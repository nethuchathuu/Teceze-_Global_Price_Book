import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, DollarSign, Download, Share2 } from "lucide-react";
import { toast } from "sonner";
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { PricingResult as PricingResultType } from "../types/pricing";

interface PricingResultProps {
  result: PricingResultType;
  onNewCalculation: () => void;
}

const PricingResult = ({ result, onNewCalculation }: PricingResultProps) => {
  const formatCurrency = (amount: number, currency: string) => {
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
    });
    return formatter.format(amount);
  };

  const handleShare = () => {
    const shareText = `Teceze Global Pricing: ${formatCurrency(result.basePrice, result.currency)} for ${result.serviceType} (${result.serviceLevel}) in ${result.configuration.country}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Teceze Global Pricing Quote',
        text: shareText,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(shareText);
      toast.success("Pricing details copied to clipboard!");
    }
  };

  const handleDownload = () => {
    try {
      const doc = new jsPDF();
      
      // Company Header
      doc.setFontSize(20);
      doc.setTextColor(0, 51, 102); // Dark blue
      doc.text('TECEZE GLOBAL', 20, 30);
      
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      doc.text('Professional IT Services Quote', 20, 40);
      
      // Quote Information
      doc.setFontSize(14);
      doc.setTextColor(0, 51, 102);
      doc.text('QUOTE DETAILS', 20, 60);
      
      // Add a line
      doc.setLineWidth(0.5);
      doc.setDrawColor(0, 51, 102);
      doc.line(20, 65, 190, 65);
      
      // Quote details table
      const quoteDetails = [
        ['Quote ID', `TGQ-${Date.now()}`],
        ['Generated Date', new Date().toLocaleDateString()],
        ['Region', result.configuration.region],
        ['Country', result.configuration.country],
        ['Service Level', result.serviceLevel],
        ['Service Type', result.serviceType],
        ['Working Hours', result.configuration.workingHours === 'business' ? 'Business Hours' : 
                         result.configuration.workingHours === 'out-of-hours' ? 'Out of Hours (1.5x)' : 
                         'Weekends/Holidays (2x)'],
        ['Travel Distance', `${result.configuration.travelDistance || 0} km`],
        ['Backfill Coverage', result.configuration.includeBackfill ? 'Included' : 'Not Included'],
      ];

      autoTable(doc, {
        startY: 75,
        head: [['Detail', 'Value']],
        body: quoteDetails,
        theme: 'striped',
        headStyles: { fillColor: [0, 51, 102] },
        margin: { left: 20, right: 20 },
        columnStyles: {
          0: { cellWidth: 50 },
          1: { cellWidth: 120 }
        }
      });

      // Price Breakdown
      let currentY = (doc as any).lastAutoTable.finalY + 20;
      
      doc.setFontSize(14);
      doc.setTextColor(0, 51, 102);
      doc.text('PRICE BREAKDOWN', 20, currentY);
      
      doc.setLineWidth(0.5);
      doc.line(20, currentY + 5, 190, currentY + 5);
      
      const breakdownData = [];
      
      if (result.breakdown) {
        breakdownData.push(['Base Price', formatCurrency(result.breakdown.basePrice, result.currency)]);
        
        if (result.breakdown.serviceManagementFee > 0) {
          breakdownData.push(['Service Management Fee (5%)', formatCurrency(result.breakdown.serviceManagementFee, result.currency)]);
        }
        
        if (result.breakdown.travelCharges > 0) {
          breakdownData.push(['Travel Charges', formatCurrency(result.breakdown.travelCharges, result.currency)]);
        }
        
        if (result.breakdown.outOfHoursMultiplier > 0) {
          breakdownData.push(['Out of Hours Multiplier', formatCurrency(result.breakdown.outOfHoursMultiplier, result.currency)]);
        }
        
        if (result.breakdown.cancellationProtection > 0) {
          breakdownData.push(['Cancellation Protection', formatCurrency(result.breakdown.cancellationProtection, result.currency)]);
        }
        
        if (result.breakdown.transitionCosts > 0) {
          breakdownData.push(['Transition Costs', formatCurrency(result.breakdown.transitionCosts, result.currency)]);
        }
        
        breakdownData.push(['', '']); // Empty row for spacing
        breakdownData.push(['Subtotal', formatCurrency(result.breakdown.subtotal, result.currency)]);
        
        if (result.breakdown.taxes > 0) {
          breakdownData.push(['Taxes (est. 10%)', formatCurrency(result.breakdown.taxes, result.currency)]);
        }
        
        breakdownData.push(['', '']); // Empty row for spacing
        breakdownData.push(['TOTAL PRICE', formatCurrency(result.breakdown.totalPrice, result.currency)]);
      }

      autoTable(doc, {
        startY: currentY + 15,
        head: [['Item', 'Amount']],
        body: breakdownData,
        theme: 'striped',
        headStyles: { fillColor: [0, 51, 102] },
        margin: { left: 20, right: 20 },
        columnStyles: {
          0: { cellWidth: 120 },
          1: { cellWidth: 50, halign: 'right' }
        },
        didParseCell: function (data) {
          if (data.row.index === breakdownData.length - 1 && data.column.index === 1) {
            data.cell.styles.fillColor = [0, 51, 102];
            data.cell.styles.textColor = [255, 255, 255];
            data.cell.styles.fontStyle = 'bold';
          }
          if (data.row.index === breakdownData.length - 1 && data.column.index === 0) {
            data.cell.styles.fontStyle = 'bold';
          }
        }
      });

      // Terms and Conditions
      currentY = (doc as any).lastAutoTable.finalY + 20;
      
      doc.setFontSize(14);
      doc.setTextColor(0, 51, 102);
      doc.text('TERMS AND CONDITIONS', 20, currentY);
      
      doc.setLineWidth(0.5);
      doc.line(20, currentY + 5, 190, currentY + 5);
      
      doc.setFontSize(9);
      doc.setTextColor(0, 0, 0);
      
      const terms = result.termsAndConditions || [
        "All prices are exclusive of taxes (unless taxes included option selected)",
        "5% Service Management fee is charged additionally from the overall monthly billing",
        "Travel charges included for distances up to 50km. Additional $0.40 per km for longer distances",
        "Prices applicable only for Business Hours on Working days",
        "Out of hours support: charges are 1.5x of the above estimate",
        "Weekend/Holiday support: charges are 2x of the above estimate",
        "Site access denied charges: full day rate will be charged",
        "Cancellation within 24 hours: 50% cancellation charges apply",
        "Transition costs additional at T&M rates for site knowledge acquisition",
        "Prices based on standard L1-L5 infrastructure support scope"
      ];
      
      let termY = currentY + 15;
      terms.forEach((term, index) => {
        const lines = doc.splitTextToSize(`${index + 1}. ${term}`, 170);
        doc.text(lines, 20, termY);
        termY += lines.length * 4;
        
        // Add new page if needed
        if (termY > 280) {
          doc.addPage();
          termY = 20;
        }
      });
      
      // Footer
      const pageCount = (doc as any).internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(128, 128, 128);
        doc.text('Teceze Global - Professional IT Services', 20, 290);
        doc.text(`Page ${i} of ${pageCount}`, 180, 290);
        doc.text(`Generated on ${new Date().toLocaleDateString()}`, 150, 285);
      }
      
      // Save the PDF
      const filename = `Teceze-Quote-${result.configuration.country}-${Date.now()}.pdf`;
      doc.save(filename);
      
      toast.success("PDF quote downloaded successfully!");
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error("Failed to generate PDF. Please try again.");
    }
  };

  return (
    <Card className="shadow-pricing">
      <CardHeader className="bg-gradient-secondary">
        <CardTitle className="flex items-center space-x-2">
          <CheckCircle className="w-5 h-5 text-success" />
          <span>Pricing Quote Generated</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        {/* Price Display */}
        <div className="text-center mb-8">
          <div className="bg-gradient-primary text-primary-foreground p-6 rounded-xl mb-4">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <DollarSign className="w-6 h-6" />
              <span className="text-lg font-medium">Total Price</span>
            </div>
            <div className="text-4xl font-bold tracking-tight">
              {formatCurrency(result.basePrice, result.currency)}
            </div>
          </div>
        </div>

        {/* Configuration Summary */}
        <div className="space-y-4 mb-6">
          <h4 className="font-semibold text-lg">Quote Details</h4>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Region</label>
              <div className="font-medium">{result.configuration.region}</div>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Country</label>
              <div className="font-medium">{result.configuration.country}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Service Level</label>
              <div>
                <Badge variant="secondary" className="font-medium">
                  {result.serviceLevel}
                </Badge>
              </div>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Service Type</label>
              <div className="font-medium text-sm">{result.serviceType}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Working Hours</label>
              <div>
                <Badge variant={result.configuration.workingHours === 'business' ? "default" : "destructive"}>
                  {result.configuration.workingHours === 'business' ? 'Business Hours' : 
                   result.configuration.workingHours === 'out-of-hours' ? 'Out of Hours (1.5x)' : 
                   'Weekends/Holidays (2x)'}
                </Badge>
              </div>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Travel Distance</label>
              <div className="font-medium">{result.configuration.travelDistance || 0} km</div>
            </div>
          </div>

          {result.configuration.includeBackfill !== undefined && (
            <div>
              <label className="text-sm text-muted-foreground">Backfill Coverage</label>
              <div>
                <Badge variant={result.configuration.includeBackfill ? "default" : "outline"}>
                  {result.configuration.includeBackfill ? "Included" : "Not Included"}
                </Badge>
              </div>
            </div>
          )}
        </div>

        {/* Price Breakdown */}
        {result.breakdown && (
          <>
            <Separator className="my-6" />
            <div className="space-y-4 mb-6">
              <h4 className="font-semibold text-lg">Price Breakdown</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Base Price:</span>
                  <span className="font-medium">{formatCurrency(result.breakdown.basePrice, result.currency)}</span>
                </div>
                
                {result.breakdown.serviceManagementFee > 0 && (
                  <div className="flex justify-between">
                    <span>Service Management Fee (5%):</span>
                    <span className="font-medium">{formatCurrency(result.breakdown.serviceManagementFee, result.currency)}</span>
                  </div>
                )}
                
                {result.breakdown.travelCharges > 0 && (
                  <div className="flex justify-between">
                    <span>Travel Charges:</span>
                    <span className="font-medium">{formatCurrency(result.breakdown.travelCharges, result.currency)}</span>
                  </div>
                )}
                
                {result.breakdown.outOfHoursMultiplier > 0 && (
                  <div className="flex justify-between">
                    <span>Out of Hours Multiplier:</span>
                    <span className="font-medium">{formatCurrency(result.breakdown.outOfHoursMultiplier, result.currency)}</span>
                  </div>
                )}
                
                {result.breakdown.cancellationProtection > 0 && (
                  <div className="flex justify-between">
                    <span>Cancellation Protection:</span>
                    <span className="font-medium">{formatCurrency(result.breakdown.cancellationProtection, result.currency)}</span>
                  </div>
                )}
                
                {result.breakdown.transitionCosts > 0 && (
                  <div className="flex justify-between">
                    <span>Transition Costs:</span>
                    <span className="font-medium">{formatCurrency(result.breakdown.transitionCosts, result.currency)}</span>
                  </div>
                )}
                
                <Separator className="my-2" />
                <div className="flex justify-between font-medium">
                  <span>Subtotal:</span>
                  <span>{formatCurrency(result.breakdown.subtotal, result.currency)}</span>
                </div>
                
                {result.breakdown.taxes > 0 && (
                  <div className="flex justify-between">
                    <span>Taxes (est. 10%):</span>
                    <span className="font-medium">{formatCurrency(result.breakdown.taxes, result.currency)}</span>
                  </div>
                )}
                
                <Separator className="my-2" />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total Price:</span>
                  <span>{formatCurrency(result.breakdown.totalPrice, result.currency)}</span>
                </div>
              </div>
            </div>
          </>
        )}

        <Separator className="my-6" />

        {/* Terms and Conditions */}
        <div className="bg-accent/50 p-4 rounded-lg mb-6">
          <h5 className="font-medium mb-3">Terms and Conditions:</h5>
          <ul className="text-xs text-muted-foreground space-y-1">
            {result.termsAndConditions?.map((term, index) => (
              <li key={index}>• {term}</li>
            )) || (
              <>
                <li>• Prices are subject to change based on final requirements</li>
                <li>• Travel expenses may apply for on-site services</li>
                <li>• Volume discounts available for multiple engagements</li>
                <li>• Payment terms: 60 days from invoice date</li>
              </>
            )}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
          <Button 
            onClick={handleDownload}
            variant="outline"
            className="flex-1 h-11"
          >
            <Download className="w-4 h-4 mr-2" />
            Download Quote
          </Button>
          <Button 
            onClick={handleShare}
            variant="outline"
            className="flex-1 h-11"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share Quote
          </Button>
          <Button 
            onClick={onNewCalculation}
            className="flex-1 h-11 bg-gradient-primary hover:bg-gradient-primary/90"
          >
            New Calculation
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default PricingResult;
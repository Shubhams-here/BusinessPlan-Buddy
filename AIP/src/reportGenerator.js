// Business Report Generator Module
class BusinessReportGenerator {
    constructor() {
        this.sections = {
            standard: [
                'Executive Summary',
                'Company Description',
                'Market Analysis',
                'Organization & Management',
                'Service or Product Line',
                'Marketing & Sales',
                'Financial Projections',
                'Funding Request',
                'Appendix'
            ],
            tech: [
                'Product Development',
                'Technology Stack',
                'Intellectual Property',
                'Data Security',
                'Scalability Plan'
            ],
            finance: [
                'Regulatory Compliance',
                'Risk Management',
                'Financial Controls',
                'Investment Strategy',
                'Compliance Framework'
            ],
            retail: [
                'Location Analysis',
                'Inventory Management',
                'Supplier Relationships',
                'Customer Experience',
                'Retail Operations'
            ]
        };

        this.industryTips = {
            technology: [
                'Focus on scalability and innovation',
                'Consider cloud infrastructure costs',
                'Plan for rapid iteration cycles',
                'Include cybersecurity measures',
                'Document API integrations'
            ],
            finance: [
                'Detail compliance requirements',
                'Include risk assessment protocols',
                'Document financial controls',
                'Plan for regulatory changes',
                'Consider cybersecurity measures'
            ],
            retail: [
                'Analyze foot traffic patterns',
                'Plan inventory management',
                'Consider seasonal variations',
                'Document supplier relationships',
                'Plan customer loyalty programs'
            ],
            food: [
                'Detail food safety protocols',
                'Plan for seasonal menu changes',
                'Consider supply chain logistics',
                'Document health regulations',
                'Plan for waste management'
            ]
        };
    }

    generateReport(businessData) {
        const { name, industry, stage, goals } = businessData;
        let report = {
            title: `${name} Business Plan`,
            sections: []
        };

        // Add standard sections
        report.sections = [...this.sections.standard];

        // Add industry-specific sections
        if (this.sections[industry]) {
            report.sections = [...report.sections, ...this.sections[industry]];
        }

        // Generate content for each section
        report.content = report.sections.map(section => ({
            title: section,
            content: this.generateSectionContent(section, businessData)
        }));

        return report;
    }

    generateSectionContent(section, businessData) {
        const { industry, stage, goals } = businessData;
        let content = '';

        switch (section) {
            case 'Executive Summary':
                content = this.generateExecutiveSummary(businessData);
                break;
            case 'Market Analysis':
                content = this.generateMarketAnalysis(businessData);
                break;
            case 'Financial Projections':
                content = this.generateFinancialProjections(businessData);
                break;
            case 'Product Development':
                content = this.generateProductDevelopment(businessData);
                break;
            case 'Regulatory Compliance':
                content = this.generateComplianceContent(businessData);
                break;
            default:
                content = this.generateGenericSection(section, businessData);
        }

        return content;
    }

    generateExecutiveSummary(businessData) {
        return `
            <h3>Executive Summary</h3>
            <p>${businessData.name} is a ${businessData.stage} stage business operating in the ${businessData.industry} industry. 
            Our primary goals include ${businessData.goals}.</p>
            <p>This business plan outlines our strategy for achieving these objectives and establishing a strong market presence.</p>
        `;
    }

    generateMarketAnalysis(businessData) {
        return `
            <h3>Market Analysis</h3>
            <p>Based on the ${businessData.industry} industry and ${businessData.stage} stage, we have identified the following market opportunities:</p>
            <ul>
                <li>Target market analysis</li>
                <li>Competitive landscape</li>
                <li>Market trends and growth potential</li>
                <li>Customer segmentation</li>
            </ul>
        `;
    }

    generateFinancialProjections(businessData) {
        return `
            <h3>Financial Projections</h3>
            <p>Financial projections for ${businessData.name} include:</p>
            <ul>
                <li>Revenue forecasts</li>
                <li>Expense breakdown</li>
                <li>Profit margins</li>
                <li>Cash flow analysis</li>
                <li>Break-even analysis</li>
            </ul>
        `;
    }

    generateProductDevelopment(businessData) {
        return `
            <h3>Product Development</h3>
            <p>Our product development strategy includes:</p>
            <ul>
                <li>Development roadmap</li>
                <li>Feature prioritization</li>
                <li>Testing and quality assurance</li>
                <li>Release planning</li>
            </ul>
        `;
    }

    generateComplianceContent(businessData) {
        return `
            <h3>Regulatory Compliance</h3>
            <p>Compliance framework for ${businessData.name}:</p>
            <ul>
                <li>Regulatory requirements</li>
                <li>Compliance monitoring</li>
                <li>Risk assessment</li>
                <li>Documentation procedures</li>
            </ul>
        `;
    }

    generateGenericSection(section, businessData) {
        return `
            <h3>${section}</h3>
            <p>This section provides detailed information about ${section.toLowerCase()} for ${businessData.name}.</p>
            <p>Content will be tailored based on the ${businessData.industry} industry and ${businessData.stage} stage.</p>
        `;
    }

    getIndustryTips(industry) {
        return this.industryTips[industry] || [];
    }

    exportToPDF(report) {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Add title
        doc.setFontSize(20);
        doc.text(report.title, 20, 20);
        
        // Add sections
        let y = 40;
        report.content.forEach(section => {
            doc.setFontSize(16);
            doc.text(section.title, 20, y);
            y += 10;
            
            doc.setFontSize(12);
            const lines = doc.splitTextToSize(section.content, 170);
            lines.forEach(line => {
                doc.text(line, 20, y);
                y += 7;
            });
            y += 10;
        });
        
        return doc;
    }
}

// Export the class
export default BusinessReportGenerator; 
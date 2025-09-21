interface Credit {
    unic_id: string;
    project_name: string;
    vintage: number;
    status: string;
}

const credits: Credit[] = [
    {
        "unic_id": "UNIC-VCS-IND-2023-4F7A8C1B",
        "project_name": "Mangrove Restoration Project",
        "vintage": 2023,
        "status": "Active"
    },
    {
        "unic_id": "UNIC-GS-IND-2022-8A1B2C3D",
        "project_name": "Solar Power Plant Maharashtra",
        "vintage": 2022,
        "status": "Retired"
    },
    {
        "unic_id": "UNIC-VCS-IND-2021-9D4E7F8G",
        "project_name": "Wind Farm Rajasthan",
        "vintage": 2021,
        "status": "Active"
    },
    {
        "unic_id": "UNIC-ACR-IND-2020-1A2B3C4D",
        "project_name": "Biogas Energy Punjab",
        "vintage": 2020,
        "status": "Active"
    },
    {
        "unic_id": "UNIC-GS-IND-2019-6B7C8D9E",
        "project_name": "Hydro Dam Uttarakhand",
        "vintage": 2019,
        "status": "Retired"
    },
    {
        "unic_id": "UNIC-VCS-IND-2023-7C8D9E0F",
        "project_name": "Solar Rooftops Delhi",
        "vintage": 2023,
        "status": "Active"
    },
    {
        "unic_id": "UNIC-VCS-IND-2021-8E9F0A1B",
        "project_name": "Agroforestry Karnataka",
        "vintage": 2021,
        "status": "Active"
    },
    {
        "unic_id": "UNIC-GS-IND-2022-9F0A1B2C",
        "project_name": "Cookstove Distribution Bihar",
        "vintage": 2022,
        "status": "Retired"
    },
    {
        "unic_id": "UNIC-ACR-IND-2020-0B1C2D3E",
        "project_name": "Reforestation Assam",
        "vintage": 2020,
        "status": "Active"
    },
    {
        "unic_id": "UNIC-VCS-IND-2018-1C2D3E4F",
        "project_name": "Waste-to-Energy Gujarat",
        "vintage": 2018,
        "status": "Retired"
    }
]

interface CertificateData {
    unicId: string;
    projectName: string;
    vintage: number;
    status: string;
    timestamp: string;
}

const generateCertificateHTML = (certificateData: CertificateData): string => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Certificate - ${certificateData.unicId}</title>
    <style>
        :root {
            --border-color: #e5e7eb;
            --bg-light: #f9fafb;
            --text-primary: #1f2937;
            --text-secondary: #6b7280;
            --text-muted: #9ca3af;
            --mono-font: 'Monaco', 'Menlo', monospace;
            --status-active-bg: #d1fae5;
            --status-active-text: #059669;
        }
        
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        body {
            font: 14px/1.4 system-ui, -apple-system, 'Segoe UI', Arial, sans-serif;
            background: white;
            color: var(--text-primary);
        }
        
        .certificate {
            max-width: 600px;
            margin: 20px auto;
            border: 2px solid var(--border-color);
            background: white;
        }
        
        .header, .footer {
            background: var(--bg-light);
            padding: 16px 24px;
            text-align: center;
            border-bottom: 1px solid var(--border-color);
        }
        
        .footer { 
            border-top: 1px solid var(--border-color); 
            border-bottom: none; 
            padding: 12px 24px;
        }
        
        .title {
            font: 600 18px/1 inherit;
            margin-bottom: 4px;
        }
        
        .subtitle, .info-label, .details-title {
            text-transform: uppercase;
            letter-spacing: 0.5px;
            font-weight: 500;
        }
        
        .subtitle {
            font-size: 12px;
            color: var(--text-secondary);
        }
        
        .info-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1px;
            background: var(--border-color);
            border-bottom: 1px solid var(--border-color);
        }
        
        .info-item {
            background: white;
            padding: 12px 16px;
            border-right: 1px solid var(--border-color);
        }
        
        .info-item:nth-child(even) { border-right: none; }
        
        .info-label {
            font-size: 11px;
            color: var(--text-secondary);
            margin-bottom: 4px;
        }
        
        .info-value {
            font: 500 13px/1 inherit;
        }
        
        .mono, .info-value.mono {
            font-family: var(--mono-font);
            font-size: 12px;
        }
        
        .status-active, .status-retired {
            padding: 2px 8px;
            border-radius: 12px;
            font: 600 11px/1 inherit;
            text-transform: uppercase;
        }
        
        .status-active {
            color: var(--status-active-text);
            background: var(--status-active-bg);
        }
        
        .status-retired {
            color: var(--text-secondary);
            background: #f3f4f6;
        }
        
        .details-section {
            padding: 16px 24px;
            background: white;
        }
        
        .details-title {
            font-size: 13px;
            color: #374151;
            margin-bottom: 12px;
        }
        
        .details-table {
            width: 100%;
            border-collapse: collapse;
        }
        
        .details-table td {
            padding: 8px 0;
            border-bottom: 1px solid #f3f4f6;
            font: 500 12px/1 inherit;
        }
        
        .details-table td:first-child {
            color: var(--text-secondary);
            width: 140px;
        }
        
        .footer-text {
            font-size: 11px;
            color: var(--text-muted);
            line-height: 1.4;
        }
        
        .timestamp {
            font: 10px var(--mono-font);
            color: #d1d5db;
            margin-top: 8px;
        }
        
        @media print {
            body { font-size: 12px; }
            .certificate { margin: 0; border: 1px solid #000; }
        }
    </style>
</head>
<body>
    <div class="certificate">
        <div class="header">
            <div class="title">Carbon Credit Certificate</div>
            <div class="subtitle">Retirement Verification</div>
        </div>
        
        <div class="info-grid">
            <div class="info-item">
                <div class="info-label">UNIC ID</div>
                <div class="info-value mono">${certificateData.unicId}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Status</div>
                <div class="info-value">
                    <span class="${certificateData.status === 'Active' ? 'status-active' : 'status-retired'}">${certificateData.status}</span>
                </div>
            </div>
            <div class="info-item">
                <div class="info-label">Project</div>
                <div class="info-value">${certificateData.projectName}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Vintage Year</div>
                <div class="info-value">${certificateData.vintage}</div>
            </div>
        </div>
        
        <div class="details-section">
            <div class="details-title">Certificate Details</div>
            <table class="details-table">
                <tr>
                    <td>Certificate ID:</td>
                    <td class="mono">${certificateData.unicId}</td>
                </tr>
                <tr>
                    <td>Project Name:</td>
                    <td>${certificateData.projectName}</td>
                </tr>
                <tr>
                    <td>Vintage Year:</td>
                    <td>${certificateData.vintage}</td>
                </tr>
                <tr>
                    <td>Credit Status:</td>
                    <td>${certificateData.status}</td>
                </tr>
                <tr>
                    <td>Generated:</td>
                    <td>${new Date(certificateData.timestamp).toLocaleString()}</td>
                </tr>
                <tr>
                    <td>Document Type:</td>
                    <td>Retirement Certificate</td>
                </tr>
            </table>
        </div>
        
        <div class="footer">
            <div class="footer-text">
                This certificate verifies the authenticity and status of the carbon credit listed above.<br>
                Generated automatically by the Carbon Credits Management System.
            </div>
            <div class="timestamp">
                Generated: ${new Date().toISOString()}
            </div>
        </div>
    </div>
</body>
</html>`
}

export { credits, generateCertificateHTML, type Credit, type CertificateData }
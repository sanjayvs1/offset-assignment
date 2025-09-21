import { generateCertificateHTML, type Credit, type CertificateData } from '../const'

const StatusIndicator = ({ status }: { status: string }) => {
  const isActive = status === 'Active'
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium ${
      isActive 
        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
        : 'bg-slate-50 text-slate-600 border border-slate-300'
    }`}>
      {status}
    </span>
  )
}

const downloadCertificate = (credit: Credit) => {
  const certificateData: CertificateData = {
    unicId: credit.unic_id,
    projectName: credit.project_name,
    vintage: credit.vintage,
    status: credit.status,
    timestamp: new Date().toISOString()
  }

  const htmlContent = generateCertificateHTML(certificateData)

  const blob = new Blob([htmlContent], { type: 'text/html' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `retirement-certificate-${credit.unic_id}.html`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export const CreditDetails = ({ 
  credit, 
  onBack 
}: { 
  credit: Credit
  onBack: () => void 
}) => {
  const certificateData: CertificateData = {
    unicId: credit.unic_id,
    projectName: credit.project_name,
    vintage: credit.vintage,
    status: credit.status,
    timestamp: new Date().toISOString()
  }

  const htmlContent = generateCertificateHTML(certificateData)

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="px-6 py-8">
        <div className="mb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors mb-4"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Registry
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Credit Details</h1>
            <p className="text-sm text-slate-600 mt-1">{credit.project_name}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-300 p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-6">Credit Information</h2>
            
            <div className="space-y-0 divide-y divide-slate-100">
              <div className="flex justify-between py-4 first:pt-0">
                <dt className="text-sm font-medium text-slate-600">UNIC ID</dt>
                <dd className="text-sm text-slate-900 font-mono break-all max-w-xs text-right">{credit.unic_id}</dd>
              </div>
              
              <div className="flex justify-between py-4">
                <dt className="text-sm font-medium text-slate-600">Project Name</dt>
                <dd className="text-sm text-slate-900 max-w-xs text-right">{credit.project_name}</dd>
              </div>
              
              <div className="flex justify-between py-4">
                <dt className="text-sm font-medium text-slate-600">Vintage Year</dt>
                <dd className="text-sm text-slate-900 font-medium">{credit.vintage}</dd>
              </div>
              
              <div className="flex justify-between py-4 pb-0">
                <dt className="text-sm font-medium text-slate-600">Status</dt>
                <dd>
                  <StatusIndicator status={credit.status} />
                </dd>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-300">
              <div className="flex gap-3">
                <button
                  onClick={() => downloadCertificate(credit)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Download Certificate
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-300 p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-6">Certificate Preview</h2>
            
            <div className="border border-slate-300 overflow-hidden">
              <iframe
                srcDoc={htmlContent}
                className="w-full h-96 border-0"
                title="Certificate Preview"
                sandbox="allow-same-origin"
              />
            </div>
            
            <div className="mt-4 text-sm text-slate-500 text-center bg-slate-50 py-2">
              Live preview of the retirement certificate
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white border border-slate-300 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-6">Project Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50 p-4">
              <h3 className="text-sm font-semibold text-slate-600 mb-2">Project Type</h3>
              <p className="text-sm text-slate-900">
                {credit.project_name.includes('Solar') ? 'Solar Energy' :
                 credit.project_name.includes('Wind') ? 'Wind Energy' :
                 credit.project_name.includes('Hydro') ? 'Hydroelectric' :
                 credit.project_name.includes('Biogas') ? 'Biogas' :
                 credit.project_name.includes('Mangrove') ? 'Ecosystem Restoration' :
                 credit.project_name.includes('Agroforestry') || credit.project_name.includes('Reforestation') ? 'Forestry' :
                 credit.project_name.includes('Cookstove') ? 'Energy Efficiency' :
                 credit.project_name.includes('Waste') ? 'Waste Management' : 'Other'}
              </p>
            </div>
            
            <div className="bg-slate-50 p-4">
              <h3 className="text-sm font-semibold text-slate-600 mb-2">Registry</h3>
              <p className="text-sm text-slate-900">
                {credit.unic_id.includes('VCS') ? 'Verified Carbon Standard (VCS)' :
                 credit.unic_id.includes('GS') ? 'Gold Standard (GS)' :
                 credit.unic_id.includes('ACR') ? 'American Carbon Registry (ACR)' : 'Unknown'}
              </p>
            </div>
            
            <div className="bg-slate-50 p-4">
              <h3 className="text-sm font-semibold text-slate-600 mb-2">Location</h3>
              <p className="text-sm text-slate-900">
                {credit.project_name.includes('Maharashtra') ? 'Maharashtra, India' :
                 credit.project_name.includes('Rajasthan') ? 'Rajasthan, India' :
                 credit.project_name.includes('Punjab') ? 'Punjab, India' :
                 credit.project_name.includes('Uttarakhand') ? 'Uttarakhand, India' :
                 credit.project_name.includes('Delhi') ? 'Delhi, India' :
                 credit.project_name.includes('Karnataka') ? 'Karnataka, India' :
                 credit.project_name.includes('Bihar') ? 'Bihar, India' :
                 credit.project_name.includes('Assam') ? 'Assam, India' :
                 credit.project_name.includes('Gujarat') ? 'Gujarat, India' : 'India'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
import { useState, useMemo } from 'react'
import './App.css'
import { credits, generateCertificateHTML, type Credit, type CertificateData } from './const'
import { CreditDetails } from './components/CreditDetails'

type SortField = 'unic_id' | 'project_name' | 'vintage' | 'status'
type SortDirection = 'asc' | 'desc'
type ViewMode = 'table' | 'details'

const StatusIndicator = ({ status }: { status: string }) => {
  const isActive = status === 'Active'
  return (
    <span className={`px-2 py-1 text-xs font-medium border ${
      isActive 
        ? 'bg-green-100 text-green-800 border-green-300' 
        : 'bg-gray-100 text-gray-900 border-gray-300'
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


const TableHeader = ({ 
  field, 
  children, 
  sortField, 
  sortDirection, 
  onSort,
  className = ""
}: { 
  field: SortField
  children: React.ReactNode
  sortField: SortField
  sortDirection: SortDirection
  onSort: (field: SortField) => void
  className?: string
}) => {
  const isActive = sortField === field
  
  return (
    <th 
      className={`px-4 py-3 text-left text-xs font-bold text-slate-700 uppercase cursor-pointer hover:bg-slate-50 border-b border-slate-300 ${className}`}
      onClick={() => onSort(field)}
    >
      <div className="flex items-center justify-between">
        <span>{children}</span>
        <div className="flex items-center ml-2">
          {isActive ? (
            <span className="text-slate-900">
              {sortDirection === 'asc' ? '↑' : '↓'}
            </span>
          ) : (
            <span className="text-slate-400">⇅</span>
          )}
        </div>
      </div>
    </th>
  )
}


function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortField, setSortField] = useState<SortField>('project_name')
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())
  const [viewMode, setViewMode] = useState<ViewMode>('table')
  const [selectedCredit, setSelectedCredit] = useState<Credit | null>(null)

  const processedCredits = useMemo(() => {
    let filtered = credits
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase()
      filtered = credits.filter(credit => 
        credit.project_name.toLowerCase().includes(term) ||
        credit.vintage.toString().includes(term) ||
        credit.unic_id.toLowerCase().includes(term)
      )
    }

    return filtered.sort((a, b) => {
      let aVal = a[sortField]
      let bVal = b[sortField]
      
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase()
        bVal = (bVal as string).toLowerCase()
      }
      
      if (sortDirection === 'asc') {
        return aVal < bVal ? -1 : aVal > bVal ? 1 : 0
      } else {
        return aVal > bVal ? -1 : aVal < bVal ? 1 : 0
      }
    })
  }, [searchTerm, sortField, sortDirection])

  const activeCredits = processedCredits.filter(credit => credit.status === 'Active').length
  const retiredCredits = processedCredits.filter(credit => credit.status === 'Retired').length

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const handleRowSelect = (unicId: string) => {
    const newSelected = new Set(selectedRows)
    if (newSelected.has(unicId)) {
      newSelected.delete(unicId)
    } else {
      newSelected.add(unicId)
    }
    setSelectedRows(newSelected)
  }

  const handleSelectAll = () => {
    if (selectedRows.size === processedCredits.length) {
      setSelectedRows(new Set())
    } else {
      setSelectedRows(new Set(processedCredits.map(credit => credit.unic_id)))
    }
  }

  const downloadSelectedCertificates = () => {
    const selectedCredits = processedCredits.filter(credit => selectedRows.has(credit.unic_id))
    selectedCredits.forEach(credit => {
      setTimeout(() => downloadCertificate(credit), 100)
    })
  }

  const handleViewDetails = (credit: Credit) => {
    setSelectedCredit(credit)
    setViewMode('details')
  }

  const handleBackToTable = () => {
    setViewMode('table')
    setSelectedCredit(null)
  }

  if (viewMode === 'details' && selectedCredit) {
    return <CreditDetails credit={selectedCredit} onBack={handleBackToTable} />
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto px-6 py-8">
        <div className="mb-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Offset Assignment - Carbon Credit Registry</h1>
              <div className="flex items-center gap-6 mt-3">
                <p className="text-slate-700">
                  {processedCredits.length} {processedCredits.length === 1 ? 'credit' : 'credits'}
                </p>
                <div className="flex gap-4 text-sm">
                  <span className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500"></div>
                    <span className="text-slate-700">{activeCredits} Active</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-gray-700"></div>
                    <span className="text-gray-900">{retiredCredits} Retired</span>
                  </span>
                </div>
              </div>
            </div>
            
            {selectedRows.size > 0 && (
              <div className="flex items-center gap-3">
                <span className="text-slate-700 font-medium">{selectedRows.size} selected</span>
                <button
                  onClick={downloadSelectedCertificates}
                  className="px-4 py-2 bg-blue-600 text-white font-medium hover:bg-blue-700"
                >
                  Download {selectedRows.size} {selectedRows.size === 1 ? 'Certificate' : 'Certificates'}
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="relative max-w-sm">
              <input
                type="text"
                placeholder="Search by name or vintage..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-4 pr-4 py-2 border border-slate-300 bg-white text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>
            
            {searchTerm && (
              <div className="text-slate-700 bg-white px-3 py-2 border border-slate-300">
                {processedCredits.length} of {credits.length}
              </div>
            )}
          </div>
        </div>

        <div className="bg-white border border-slate-300 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
            <thead className="bg-slate-100 border-b border-slate-300">
              <tr>
                <th className="w-12 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedRows.size === processedCredits.length && processedCredits.length > 0}
                    onChange={handleSelectAll}
                    className="h-4 w-4"
                  />
                </th>
                  <TableHeader
                    field="unic_id"
                    sortField={sortField}
                    sortDirection={sortDirection}
                    onSort={handleSort}
                    className="w-52"
                  >
                    UNIC ID
                  </TableHeader>
                  <TableHeader
                    field="project_name"
                    sortField={sortField}
                    sortDirection={sortDirection}
                    onSort={handleSort}
                    className="min-w-0"
                  >
                    Project Name
                  </TableHeader>
                  <TableHeader
                    field="vintage"
                    sortField={sortField}
                    sortDirection={sortDirection}
                    onSort={handleSort}
                    className="w-24"
                  >
                    Vintage
                  </TableHeader>
                  <TableHeader
                    field="status"
                    sortField={sortField}
                    sortDirection={sortDirection}
                    onSort={handleSort}
                    className="w-28"
                  >
                    Status
                  </TableHeader>
                  <th className="w-44 px-4 py-3 text-left text-xs font-bold text-slate-700 uppercase border-b border-slate-300">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {processedCredits.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-slate-600">
                      {searchTerm 
                        ? `No credits found matching "${searchTerm}"`
                        : "No credits available"
                      }
                    </td>
                  </tr>
                ) : (
                  processedCredits.map((credit) => (
                    <tr 
                      key={credit.unic_id}
                      className={`border-b border-slate-300 hover:bg-slate-50 ${
                        selectedRows.has(credit.unic_id) ? 'bg-blue-50' : ''
                      }`}
                    >
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={selectedRows.has(credit.unic_id)}
                          onChange={() => handleRowSelect(credit.unic_id)}
                          className="h-4 w-4"
                        />
                      </td>
                      <td className="px-4 py-3 text-xs font-mono text-slate-800">
                        {credit.unic_id}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-900 font-medium">
                        {credit.project_name}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-800 font-medium">
                        {credit.vintage}
                      </td>
                      <td className="px-4 py-3">
                        <StatusIndicator status={credit.status} />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleViewDetails(credit)}
                            className="px-3 py-1 bg-slate-200 text-slate-800 hover:bg-slate-300"
                          >
                            View
                          </button>
                          <button
                            onClick={() => downloadCertificate(credit)}
                            className="px-3 py-1 bg-blue-600 text-white hover:bg-blue-700"
                          >
                            Download
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 flex justify-between items-center text-sm text-slate-600 bg-white px-4 py-3 border border-slate-300">
          <div>
            Showing {processedCredits.length} {processedCredits.length === 1 ? 'credit' : 'credits'}
            {searchTerm && (
              <span className="text-slate-500"> (filtered from {credits.length} total)</span>
            )}
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500"></div>
              <span>{activeCredits} Active</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gray-900"></div>
              <span>{retiredCredits} Retired</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

import TopBar from './TopBar'
import Sidebar from './Sidebar'
import TableOfContents from './TableOfContents'

export default function Layout({ children, tocItems = [], hero }) {
  return (
    <div className="min-h-screen bg-[#F8F9FA] font-[Inter]">
      <TopBar />
      <div className="flex">
        <Sidebar />

        {/* Main content */}
        <main className="flex-1 min-w-0 overflow-hidden">
          {/* Full-width hero slot — renders outside the max-width article */}
          {hero}

          <div className="flex justify-center">
            <article className="w-full max-w-[800px] px-8 py-8 text-[#191C1D]">
              {children}
            </article>

            {/* Right TOC */}
            {tocItems.length > 0 && (
              <div className="hidden xl:block w-56 shrink-0">
                <TableOfContents items={tocItems} />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

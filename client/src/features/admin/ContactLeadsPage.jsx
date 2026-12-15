import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronLeft, ChevronRight, Mail, Phone } from "lucide-react";
import { API_BASE_URL } from "../../config/api";
import Navbar from "../../components/Navbar";

const PAGE_SIZE = 10;

const formatDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString();
};

export default function ContactLeadsPage({ onLogout }) {
  const [leads, setLeads] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: PAGE_SIZE,
    total: 0,
    totalPages: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const token = localStorage.getItem("authToken");

    const fetchLeads = async () => {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const response = await fetch(
          `${API_BASE_URL}/api/admin/contact-leads?page=${pagination.page}&limit=${PAGE_SIZE}`,
          {
            headers: { Authorization: `Bearer ${token || ""}` },
            signal: controller.signal,
          }
        );
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to load contact leads.");
        }
        if (!Array.isArray(data.data) || !data.pagination) {
          throw new Error("The server returned an invalid contact leads response.");
        }

        setLeads(data.data);
        setPagination(data.pagination);
      } catch (error) {
        if (error.name !== "AbortError") {
          setErrorMessage(error.message || "Unable to load contact leads.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchLeads();
    return () => controller.abort();
  }, [pagination.page]);

  const firstItem = pagination.total === 0 ? 0 : (pagination.page - 1) * PAGE_SIZE + 1;
  const lastItem = Math.min(pagination.page * PAGE_SIZE, pagination.total);
  const startPage = Math.max(1, Math.min(pagination.page - 2, pagination.totalPages - 4));
  const pageNumbers = Array.from(
    { length: Math.min(5, pagination.totalPages) },
    (_, index) => startPage + index
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans flex flex-col">
      <Navbar onLogout={onLogout} />

      <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0e6b38] mb-3"
            >
              <ArrowLeft className="w-4 h-4" />
              Operator Management
            </Link>
            <h1 className="text-2xl sm:text-[28px] font-bold text-slate-900 tracking-tight">
              Contact Leads
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Project inquiries submitted through the website contact form.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start sm:self-auto px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-600 shadow-sm">
            <Mail className="w-4 h-4 text-[#0e6b38]" />
            {pagination.total} {pagination.total === 1 ? "lead" : "leads"}
          </div>
        </div>

        <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          {errorMessage ? (
            <div role="alert" className="m-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorMessage}
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1050px] text-left">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                      <th className="px-5 py-4 font-bold">Name &amp; Email</th>
                      <th className="px-5 py-4 font-bold">Phone</th>
                      <th className="px-5 py-4 font-bold">Project Category</th>
                      <th className="px-5 py-4 font-bold w-[34%]">Project Scope</th>
                      <th className="px-5 py-4 font-bold whitespace-nowrap">Submitted</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {isLoading ? (
                      <tr>
                        <td colSpan="5" className="px-5 py-14 text-center text-sm text-slate-500">
                          Loading contact leads...
                        </td>
                      </tr>
                    ) : leads.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="px-5 py-14 text-center">
                          <Mail className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                          <p className="text-sm font-semibold text-slate-700">No contact leads yet</p>
                          <p className="text-xs text-slate-500 mt-1">
                            New project inquiries will appear here.
                          </p>
                        </td>
                      </tr>
                    ) : (
                      leads.map((lead) => (
                        <tr key={lead.id} className="align-top hover:bg-slate-50/70">
                          <td className="px-5 py-4">
                            <p className="text-sm font-semibold text-slate-800">{lead.fullName}</p>
                            <a
                              href={`mailto:${lead.workEmail}`}
                              className="text-xs text-[#0e6b38] hover:underline break-all"
                            >
                              {lead.workEmail}
                            </a>
                          </td>
                          <td className="px-5 py-4 text-xs text-slate-600">
                            {lead.phone ? (
                              <a href={`tel:${lead.phone}`} className="inline-flex items-center gap-1.5 hover:text-[#0e6b38] whitespace-nowrap">
                                <Phone className="w-3.5 h-3.5" />
                                {lead.phone}
                              </a>
                            ) : (
                              "—"
                            )}
                          </td>
                          <td className="px-5 py-4 text-xs font-medium text-slate-700">
                            {lead.projectType}
                          </td>
                          <td className="px-5 py-4 text-xs text-slate-600 whitespace-pre-wrap break-words">
                            {lead.message}
                          </td>
                          <td className="px-5 py-4 text-xs text-slate-500 whitespace-nowrap">
                            {formatDate(lead.createdAt)}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-4 border-t border-slate-100">
                <p className="text-xs text-slate-500">
                  Showing <span className="font-semibold text-slate-800">{firstItem}–{lastItem}</span> of{" "}
                  <span className="font-semibold text-slate-800">{pagination.total}</span> leads
                </p>
                <nav aria-label="Contact leads pages" className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPagination((current) => ({ ...current, page: current.page - 1 }))}
                    disabled={pagination.page <= 1 || isLoading}
                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  {pageNumbers.map((pageNumber) => (
                    <button
                      key={pageNumber}
                      type="button"
                      onClick={() => setPagination((current) => ({ ...current, page: pageNumber }))}
                      aria-current={pagination.page === pageNumber ? "page" : undefined}
                      className={`min-w-9 h-9 px-2 rounded-lg text-xs font-semibold ${
                        pagination.page === pageNumber
                          ? "bg-[#0e6b38] text-white"
                          : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {pageNumber}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setPagination((current) => ({ ...current, page: current.page + 1 }))}
                    disabled={pagination.page >= pagination.totalPages || isLoading}
                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label="Next page"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </nav>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

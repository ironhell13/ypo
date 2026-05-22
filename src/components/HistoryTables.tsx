import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { useDonationStore, Donation } from '@/hooks/useDonationStore';
import { formatRupiah } from '@/lib/utils';
import { format, parseISO } from 'date-fns';
import { Trash2, Search, Pencil } from 'lucide-react';
import Swal from 'sweetalert2';

export function HistoryTables() {
  const { donations, modals, deleteDonation, deleteModal, editModal } = useDonationStore();
  const [activeTab, setActiveTab] = useState<'donasi' | 'modal'>('donasi');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDate, setFilterDate] = useState('');

  const handleDeleteDonation = (id: string) => {
    Swal.fire({
      title: 'Apakah Anda yakin?',
      text: "Data donasi yang dihapus tidak dapat dikembalikan!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Ya, hapus!',
      cancelButtonText: 'Batal'
    }).then((result) => {
      if (result.isConfirmed) {
        deleteDonation(id);
        Swal.fire('Terhapus!', 'Data donasi telah dihapus.', 'success');
      }
    });
  };

  const handleDeleteModal = (id: string) => {
    Swal.fire({
      title: 'Apakah Anda yakin?',
      text: "Data modal yang dihapus tidak dapat dikembalikan!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Ya, hapus!',
      cancelButtonText: 'Batal'
    }).then((result) => {
      if (result.isConfirmed) {
        deleteModal(id);
        Swal.fire('Terhapus!', 'Data modal telah dihapus.', 'success');
      }
    });
  };

  const handleEditModal = async (modal: any) => {
    const { value: formValues } = await Swal.fire({
      title: 'Edit Modal',
      html:
        `<input id="swal-input1" class="swal2-input" value="${modal.name}" placeholder="Nama Pemberi Modal">` +
        `<input id="swal-input2" class="swal2-input" value="${modal.amount}" placeholder="Jumlah Modal" type="number">` +
        `<input id="swal-input3" class="swal2-input" value="${modal.date}" type="date">`,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Simpan',
      cancelButtonText: 'Batal',
      preConfirm: () => {
        const name = (document.getElementById('swal-input1') as HTMLInputElement).value;
        const amountStr = (document.getElementById('swal-input2') as HTMLInputElement).value;
        const date = (document.getElementById('swal-input3') as HTMLInputElement).value;
        
        if (!name || !amountStr || !date) {
          Swal.showValidationMessage('Semua field harus diisi');
          return false;
        }
        
        const amount = parseInt(amountStr, 10);
        if (isNaN(amount) || amount <= 0) {
          Swal.showValidationMessage('Jumlah modal tidak valid');
          return false;
        }

        return { name, amount, date };
      }
    });

    if (formValues) {
      editModal(modal.id, formValues);
      Swal.fire('Tersimpan!', 'Data modal telah diperbarui.', 'success');
    }
  };

  const filteredDonations = donations
    .filter(d => 
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filterDate ? d.date === filterDate : true)
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const filteredModals = modals
    .filter(m => 
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filterDate ? m.date === filterDate : true)
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <Card className="col-span-full border-border">
      <CardHeader className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex gap-4 border-b border-border w-full sm:w-auto">
          <button
            className={`pb-2 px-1 font-medium text-sm transition-colors ${activeTab === 'donasi' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground hover:text-foreground'}`}
            onClick={() => setActiveTab('donasi')}
          >
            Riwayat Donasi
          </button>
          <button
            className={`pb-2 px-1 font-medium text-sm transition-colors ${activeTab === 'modal' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground hover:text-foreground'}`}
            onClick={() => setActiveTab('modal')}
          >
            Riwayat Modal
          </button>
        </div>

        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Cari nama..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 w-full px-4 py-2 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm bg-background text-foreground transition-all placeholder:text-muted-foreground/50"
            />
          </div>
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="px-4 py-2 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm bg-background text-foreground transition-all"
          />
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
              <tr>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Jumlah</th>
                <th className="px-4 py-3">Tanggal</th>
                {activeTab === 'donasi' && (
                  <>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Sumber Dana</th>
                  </>
                )}
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {activeTab === 'donasi' ? (
                filteredDonations.length > 0 ? filteredDonations.map((d) => (
                  <tr key={d.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="px-4 py-3 font-medium text-foreground">{d.name}</td>
                    <td className="px-4 py-3">{formatRupiah(d.amount)}</td>
                    <td className="px-4 py-3">{format(parseISO(d.date), 'dd MMM yyyy')}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                        Sudah Tersalurkan
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        d.source === 'modal' 
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' 
                          : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                      }`}>
                        {d.source === 'modal' ? 'Dari Modal' : 'Donasi Langsung'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button 
                        onClick={() => handleDeleteDonation(d.id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">Tidak ada data donasi</td></tr>
                )
              ) : (
                filteredModals.length > 0 ? filteredModals.map((m) => (
                  <tr key={m.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="px-4 py-3 font-medium text-foreground">{m.name}</td>
                    <td className="px-4 py-3">{formatRupiah(m.amount)}</td>
                    <td className="px-4 py-3">{format(parseISO(m.date), 'dd MMM yyyy')}</td>
                    <td className="px-4 py-3 text-right">
                      <button 
                        onClick={() => handleEditModal(m)}
                        className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors mr-1"
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteModal(m.id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">Tidak ada data modal</td></tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

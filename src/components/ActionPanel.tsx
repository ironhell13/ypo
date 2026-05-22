import React, { useRef } from 'react';
import { Card, CardContent } from './ui/Card';
import { useDonationStore } from '@/hooks/useDonationStore';
import { Download, Upload, FileSpreadsheet, FileText } from 'lucide-react';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { toast } from 'sonner';

export function ActionPanel() {
  const { donations, modals, importData } = useDonationStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const exportExcel = () => {
    const wb = XLSX.utils.book_new();
    const wsDonations = XLSX.utils.json_to_sheet(donations);
    const wsModals = XLSX.utils.json_to_sheet(modals);
    
    XLSX.utils.book_append_sheet(wb, wsDonations, "Riwayat Donasi");
    XLSX.utils.book_append_sheet(wb, wsModals, "Riwayat Modal");
    
    XLSX.writeFile(wb, "YPO_Data.xlsx");
    toast.success("Berhasil export Excel");
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Laporan Donasi YPO", 14, 15);
    
    autoTable(doc, {
      head: [['Nama', 'Jumlah', 'Tanggal', 'Sumber']],
      body: donations.map(d => [d.name, d.amount.toLocaleString('id-ID'), d.date, d.source]),
      startY: 20,
    });

    doc.addPage();
    doc.text("Laporan Modal YPO", 14, 15);
    autoTable(doc, {
      head: [['Nama', 'Jumlah', 'Tanggal']],
      body: modals.map(m => [m.name, m.amount.toLocaleString('id-ID'), m.date]),
      startY: 20,
    });

    doc.save("YPO_Laporan.pdf");
    toast.success("Berhasil export PDF");
  };

  const downloadJSON = () => {
    const dataStr = JSON.stringify({ modals, donations }, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'ypo-backup.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    toast.success("Backup JSON berhasil diunduh");
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (json.modals && json.donations) {
          importData(json);
          toast.success("Data berhasil diimport");
        } else {
          toast.error("Format file JSON tidak valid");
        }
      } catch (err) {
        toast.error("Gagal membaca file JSON");
      }
    };
    reader.readAsText(file);
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <Card className="col-span-full border-border">
      <CardContent className="p-6">
        <div className="flex flex-wrap gap-4">
          <button onClick={exportExcel} className="flex items-center gap-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 px-4 py-2.5 rounded-xl font-medium shadow-sm transition-all active:scale-[0.98] dark:bg-emerald-900/30 dark:text-emerald-400 dark:hover:bg-emerald-900/50">
            <FileSpreadsheet size={18} />
            Export Excel
          </button>
          
          <button onClick={exportPDF} className="flex items-center gap-2 bg-red-100 hover:bg-red-200 text-red-800 px-4 py-2.5 rounded-xl font-medium shadow-sm transition-all active:scale-[0.98] dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50">
            <FileText size={18} />
            Export PDF
          </button>

          <button onClick={downloadJSON} className="flex items-center gap-2 bg-blue-100 hover:bg-blue-200 text-blue-800 px-4 py-2.5 rounded-xl font-medium shadow-sm transition-all active:scale-[0.98] dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50">
            <Download size={18} />
            Backup JSON
          </button>

          <div className="relative">
            <input 
              type="file" 
              accept=".json" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
              onChange={handleImportJSON}
              ref={fileInputRef}
            />
            <button className="flex items-center gap-2 bg-muted hover:bg-muted/80 text-foreground px-4 py-2.5 rounded-xl font-medium shadow-sm transition-all active:scale-[0.98] pointer-events-none">
              <Upload size={18} />
              Import JSON
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

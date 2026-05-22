import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { useDonationStore } from '@/hooks/useDonationStore';
import { toast } from 'sonner';
import { format } from 'date-fns';

export function DonationForm() {
  const addDonation = useDonationStore((state) => state.addDonation);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !amount || !date) {
      toast.error('Harap isi semua field');
      return;
    }

    const numAmount = parseInt(amount.replace(/\D/g, ''), 10);
    if (isNaN(numAmount) || numAmount <= 0) {
      toast.error('Jumlah donasi tidak valid');
      return;
    }

    addDonation({
      name,
      amount: numAmount,
      date,
    });

    toast.success('Donasi berhasil disimpan!');
    setName('');
    setAmount('');
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    if (val) {
      setAmount(parseInt(val, 10).toLocaleString('id-ID'));
    } else {
      setAmount('');
    }
  };

  return (
    <Card className="border-primary/20 dark:border-primary/50 shadow-md">
      <CardHeader>
        <CardTitle className="text-primary">Catat Donasi Baru</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">Nama Pendonasi</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 border border-border bg-background rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-all placeholder:text-muted-foreground/50"
              placeholder="Masukkan nama"
            />
          </div>
          
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">Jumlah Donasi (Rp)</label>
            <input
              type="text"
              value={amount}
              onChange={handleAmountChange}
              className="w-full px-4 py-2.5 border border-border bg-background rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-all placeholder:text-muted-foreground/50"
              placeholder="Contoh: 500.000"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">Tanggal Donasi</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2.5 border border-border bg-background rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-all placeholder:text-muted-foreground/50"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2.5 px-4 rounded-xl shadow-sm transition-all active:scale-[0.98]"
          >
            Simpan Donasi
          </button>
        </form>
      </CardContent>
    </Card>
  );
}

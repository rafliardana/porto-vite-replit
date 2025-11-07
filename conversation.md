## no 3 juga tanpa alias

Ini adalah *query* untuk Soal No. 3, yang berfungsi untuk menampilkan data gabungan dari 4 tabel yang sudah direlasikan, tanpa menggunakan alias tabel dan tetap mengikuti aturan penamaan dengan NIM `2421108`.

```sql
SELECT
    transgaji2421108.noslipgaji2421108,
    transgaji2421108.tglgajian2421108,
    karyawan2421108.kdkaryawan2421108,
    karyawan2421108.namakaryawan2421108,
    karyawan2421108.jabatan2421108,
    transgaji2421108.gajipokok2421108,
    transgaji2421108.tunjangananak2421108,
    transgaji2421108.tunjanganjabatan2421108,
    transgaji2421108.uangmakan2421108,
    transgaji2421108.potongan2421108,
    keuangan2421108.kdkeuangan2421108,
    keuangan2421108.namakeuangan2421108,
    pimpinan2421108.kdpimpinan2421108,
    pimpinan2421108.namapimpinan2421108
FROM
    transgaji2421108
    JOIN karyawan2421108 ON transgaji2421108.kdKaryawan2421108 = karyawan2421108.kdkaryawan2421108
    JOIN keuangan2421108 ON transgaji2421108.kdkeuangan2421108 = keuangan2421108.kdkeuangan2421108
    JOIN pimpinan2421108 ON transgaji2421108.kdpimpinan2421108 = pimpinan2421108.kdpimpinan2421108;
```
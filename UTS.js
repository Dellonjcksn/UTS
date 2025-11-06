// Class dasar untuk semua jenis cuti
class Cuti {
    constructor(jenis, kuota) {
        this.jenis = jenis;
        this.kuota = kuota;
    }

    ajukan(hari) {
        if (hari <= this.kuota) {
            this.kuota -= hari;
            console.log(`Cuti ${this.jenis} disetujui! Sisa: ${this.kuota} hari.`);
        } else {
            console.log(`Kuota cuti ${this.jenis} tidak cukup.`);
        }
    }
}

// Class Karyawan
class Karyawan {
    constructor(nama) {
        this.nama = nama;
        this.cuti = {
            Tahunan: new Cuti("Tahunan", 12),
            Sakit: new Cuti("Sakit", 2),
            Melahirkan: new Cuti("Melahirkan", 90)
        };
    }

    ajukanCuti(jenis, hari) {
        if (this.cuti[jenis]) {
            this.cuti[jenis].ajukan(hari);
        } else {
            console.log("Jenis cuti tidak valid.");
        }
    }

    lihatKuota() {
        console.log(`Kuota cuti ${this.nama}:`);
        for (let jenis in this.cuti) {
            console.log(`${jenis}: ${this.cuti[jenis].kuota} hari`);
        }
    }
}

// Contoh penggunaan
const karyawan1 = new Karyawan("Miya");
karyawan1.lihatKuota();
karyawan1.ajukanCuti("Tahunan", 5);
karyawan1.ajukanCuti("Sakit", 2);
karyawan1.ajukanCuti("Melahirkan", 89);
karyawan1.lihatKuota();

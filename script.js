
const API_URL = "http://localhost:3000/buku";

const formBuku = document.getElementById("formBuku");
const daftarBuku = document.getElementById("daftarBuku");
const btnSimpan = document.getElementById("btnSimpan");

// Menampilkan data buku
async function tampilkanBuku() {
    try {
        const response = await fetch(API_URL);
        const dataBuku = await response.json();

        daftarBuku.innerHTML = "";

        dataBuku.forEach((buku, index) => {
            daftarBuku.innerHTML += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${buku.judul}</td>
                    <td>${buku.penulis}</td>
                    <td>${buku.penerbit}</td>
                    <td>${buku.tahun}</td>
                    <td>${buku.kategori}</td>
                    <td>
                        <button onclick="editBuku(${buku.id})">Edit</button>
                        <button onclick="hapusBuku(${buku.id})">Hapus</button>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        alert("Gagal mengambil data buku!");
        console.error(error);
    }
}

// Menambahkan dan mengubah data buku
formBuku.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("id").value;

    const data = {
        judul: document.getElementById("judul").value,
        penulis: document.getElementById("penulis").value,
        penerbit: document.getElementById("penerbit").value,
        tahun: Number(document.getElementById("tahun").value),
        kategori: document.getElementById("kategori").value
    };

    try {
        if (id) {
            await fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            alert("Data buku berhasil diubah!");
        } else {
            await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            alert("Data buku berhasil ditambahkan!");
        }

        formBuku.reset();
        document.getElementById("id").value = "";
        btnSimpan.textContent = "Simpan Buku";

        tampilkanBuku();

    } catch (error) {
        alert("Gagal menyimpan data buku!");
        console.error(error);
    }
});

// Mengedit data buku
async function editBuku(id) {
    const response = await fetch(`${API_URL}/${id}`);
    const buku = await response.json();

    document.getElementById("id").value = buku.id;
    document.getElementById("judul").value = buku.judul;
    document.getElementById("penulis").value = buku.penulis;
    document.getElementById("penerbit").value = buku.penerbit;
    document.getElementById("tahun").value = buku.tahun;
    document.getElementById("kategori").value = buku.kategori;

    btnSimpan.textContent = "Update Buku";
}

// Menghapus data buku
async function hapusBuku(id) {
    const konfirmasi = confirm("Yakin ingin menghapus buku ini?");

    if (konfirmasi) {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        alert("Data buku berhasil dihapus!");
        tampilkanBuku();
    }
}

// Menampilkan data saat halaman dibuka
tampilkanBuku();

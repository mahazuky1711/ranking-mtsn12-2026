
function cari(){
const nama=document.getElementById('nama').value.trim().toLowerCase();
const tgl=document.getElementById('tgl').value.trim().toLowerCase();
const d=siswa.find(x=>x.nama.toLowerCase()===nama && x.tgl.toLowerCase()===tgl);
document.getElementById('hasil').innerHTML=d?
`<div class="result"><h3>${d.nama}</h3><p>Nilai: ${d.nilai}</p><p>Ranking: ${d.ranking}</p><p>${d.keterangan}</p></div>`:
`<div class="result">Data tidak ditemukan.</div>`;
}

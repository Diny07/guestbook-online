const supabaseUrl =
"https://bxkvcpgizsiiwlzjohrq.supabase.co";

const supabaseKey =
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ4a3ZjcGdpenNpaXdsempvaHJxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEzMzk4MDIsImV4cCI6MjA5NjkxNTgwMn0.wTC_g0528d2ZsuQX8ZdXVMZfozWyk1-L4tuHhBQnQII";

const client =
window.supabase.createClient(
    supabaseUrl,
    supabaseKey
);

const form =
document.getElementById("guestForm");

let editId = null;

const messageList =
document.getElementById("messageList");

function formatTanggal(waktu){

    const tanggal =
    new Date(waktu);

    return tanggal.toLocaleString(
        "id-ID",
        {
            dateStyle: "long",
            timeStyle: "short"
        }
    );
}

async function loadMessages(){

    const { data, error } =
    await client
    .from("guestbook")
    .select("*")
    .order("id", {
        ascending:false
    });

    if(error){

        console.error(error);

        return;
    }

    messageList.innerHTML = "";

    data.forEach(item => {

    messageList.innerHTML += `
        <div class="message">

            <h3>${item.nama}</h3>

<small>${item.email}</small>

<br>

<small>
${formatTanggal(item.created_at)}
</small>

<p>${item.pesan}</p>

            <button
onclick="editMessage(
    ${item.id},
    '${item.nama}',
    '${item.pesan}'
)">
    Edit
</button>

            <button
            onclick="deleteMessage(${item.id})">
                Hapus
            </button>

            <hr>

        </div>
    `;
});

}

form.addEventListener(
"submit",
async function(e){

    e.preventDefault();

    const nama =
    document.getElementById(
        "nama"
    ).value;

    const email =
document.getElementById("email").value;

    const pesan =
    document.getElementById(
        "pesan"
    ).value;

    if(nama.trim().length < 3){

    alert(
        "Nama minimal 3 karakter"
    );

    return;
}

const emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){

    alert(
        "Format email tidak valid"
    );

    return;
}

if(pesan.trim().length < 5){

    alert(
        "Pesan minimal 5 karakter"
    );

    return;
}

if(pesan.length > 500){

    alert(
        "Pesan maksimal 500 karakter"
    );

    return;
}

    let error;

    if(editId === null){

        ({ error } =
        await client
        .from("guestbook")
        .insert([
            {
                nama,
                email,
                pesan
            }
        ]));

    }else{

        ({ error } =
        await client
        .from("guestbook")
        .update({
            nama,
            email,
            pesan
        })
        .eq("id", editId));

        editId = null;
    }

    if(error){

        console.error(error);

        alert(
            "Operasi gagal"
        );

        return;
    }

    alert(
        "Data berhasil disimpan"
    );

    form.reset();

    loadMessages();

});

async function deleteMessage(id){

    const yakin =
confirm(
    "Yakin ingin menghapus data ini?"
);

if(!yakin){

    return;
}

    const { error } =
    await client
    .from("guestbook")
    .delete()
    .eq("id", id);

    if(error){

        console.error(error);

        alert("Gagal menghapus");

        return;
    }

    alert("Data berhasil dihapus");

    loadMessages();
}

function editMessage(
    id,
    nama,
    pesan
){

    document.getElementById(
        "nama"
    ).value = nama;

    document.getElementById(
        "pesan"
    ).value = pesan;

    editId = id;
}

loadMessages();
let contacts = [
    { id: 1, name: "Nguyễn Văn An", phone: "0901234567", email: "nguyenvanan@email.com"},
    { id: 2, name: "Trần Thị Bình", phone: "0912345678", email: "tranthibinh@email.com"},
    { id: 3, name: "Lê Văn Cường", phone: "0923456789", email: "levancuong@email.com"},
    { id: 4, name: "Phạm Thị Dung", phone: "0934567890", email: "phamthidung@email.com"},
    { id: 5, name: "Hoàng Văn Em", phone: "0945678901", email: "hoangvanem@email.com"} 
];
function addContact() {
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('contact-name').value.trim();
        const phone = document.getElementById('contact-phone').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        if(!name || name.trim() === "") {
            alert("Họ tên không được để trống!");
        }
        if(name.trim().length < 2) {
            alert("Họ tên phải có ít nhất 2 ký tự!");
        }
        let newContact = {
            name: name,
            phone: phone,
            email: email
        };
        contacts.push(newContact);
        alert("Thêm liên hệ thành công!");
        createTableRow();
    });
}
function createTableRow(contact, index) {
    const tr = document.createElement('tr');
    const sttCell = document.createElement('td');
    sttCell.textContent = index + 1;
    const nameCell = document.createElement('td');
    nameCell.textContent = contact.name;
    const phoneCell = document.createElement('td');
    phoneCell.textContent = contact.phone;
    const emailCell = document.createElement('td');
    emailCell.textContent = contact.email;
    const actionCell = document.createElement('td');
    tr.appendChild(sttCell);
    return tr;
}
let form = JSON.parse(localStorage.getItem("FormifyArrKey")) || [];

function registrationform() {
    let htmlgenerate = "";
    for (i = 0; i < form.length; i++) {
        let formlist = form[i];
        let firstname = formlist.firstname;
        let lastname = formlist.lastname;
        let dateofbirth = formlist.dateofbirth;
        let age = formlist.age;
        let email = formlist.email;
        let contact = formlist.contact;
        let address = formlist.address;
        let pincode = formlist.pincode;
        let innerhtml = `
            <div>
                <div>First Name : ${firstname}</div>
                <div>Last Name : ${lastname}</div>
                <div>Date Of Birth : ${dateofbirth}</div>
                <div>Age : ${age}</div>
                <div>E-Mail : ${email}</div>
                <div>Contact No. : ${contact}</div>
                <div>Address : ${address}</div>
                <div>Pin-Code : ${pincode}</div>
                <div><button class="remove-btn" onclick="removeformitem(${i})">Remove This Data</button></div>
            </div>
        `;
        htmlgenerate += innerhtml;
    }
    document.querySelector(".registration-form").innerHTML = htmlgenerate;
    localStorage.setItem("FormifyArrKey", JSON.stringify(form));
}
registrationform();

function removeformitem(index){
    form.splice(index,1);
    localStorage.setItem("FormifyArrKey", JSON.stringify(form));
    registrationform();
}

function clearform(){
    form = [];
    localStorage.clear("FormifyArrKey");
    registrationform();
}
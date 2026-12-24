const addBuyerBtn = document.getElementById("addBuyerBtn");
const buyerTable = document.getElementById("buyerTable");
let buyers = JSON.parse(localStorage.getItem("buyers")) || [];

function displayBuyers() {

    buyerTable.innerHTML = "";

    if (buyers.length === 0) {
        buyerTable.innerHTML = `
            <tr>
                <td colspan="5">No buyers added yet.</td>
            </tr>
        `;
        updateStats();
        return;
    }

    buyers.forEach((buyer, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${buyer.company}</td>
            <td>${buyer.country}</td>
            <td>${buyer.email}</td>
            <td>${buyer.type}</td>
            <td>${buyer.status}</td>
        `;

        buyerTable.appendChild(row);

    });

    updateStats();
}

addBuyerBtn.addEventListener("click", function() {

    const company = prompt("Enter company name:");
    if (!company || !company.trim()) return;

    const country = prompt("Enter country:");
    if (!country || !country.trim()) return;

    const email = prompt("Enter email address:");
    if (!email || !email.trim()) return;

    const type = prompt("Enter buyer type (Importer / Wholesaler / Retailer):");
    if (!type || !type.trim()) return;

    const buyer = {
        company: company.trim(),
        country: country.trim(),
        email: email.trim(),
        type: type.trim(),
        status: "New"
    };

    buyers.push(buyer);

    localStorage.setItem("buyers", JSON.stringify(buyers));

    displayBuyers();

});
function updateStats() {

    document.getElementById("totalBuyers").textContent = buyers.length;

    document.getElementById("verifiedEmails").textContent =
        buyers.filter(buyer => buyer.status === "Verified").length;

    document.getElementById("emailsSent").textContent = 0;

    document.getElementById("interestedBuyers").textContent =
        buyers.filter(buyer => buyer.status === "Interested").length;
}
displayBuyers();
/* Utilities */
function getTickets() {
  return JSON.parse(localStorage.getItem("tickets")) || [];
}

function saveTickets(tickets) {
  localStorage.setItem("tickets", JSON.stringify(tickets));
}

/* Submit Ticket */
const form = document.getElementById("ticketForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const ticket = {
      name: document.getElementById("name").value.trim(),
      issue: document.getElementById("issue").value,
      priority: document.getElementById("priority").value,
      status: "Open"
    };

    const tickets = getTickets();
    tickets.push(ticket);
    saveTickets(tickets);

    form.reset();
    alert("Ticket submitted successfully");
  });
}

/* Render Tickets */
function renderTickets(container, isAdmin = false) {
  const tickets = getTickets();
  container.innerHTML = "";

  if (tickets.length === 0) {
    container.innerHTML = `<p class="empty">No tickets available</p>`;
    return;
  }

  tickets.forEach((ticket, index) => {
    const div = document.createElement("div");
    div.className = "ticket";

    div.innerHTML = `
      <h3>${ticket.name}</h3>
      <p>${ticket.issue}</p>
      <span class="badge ${ticket.priority.toLowerCase()}">${ticket.priority}</span>

      ${isAdmin ? `
        <div class="form-group">
          <label>Status</label>
          <select data-index="${index}">
            <option ${ticket.status === "Open" ? "selected" : ""}>Open</option>
            <option ${ticket.status === "Closed" ? "selected" : ""}>Closed</option>
          </select>
        </div>
        <button class="btn secondary" data-delete="${index}">Delete</button>
      ` : `
        <p>Status: ${ticket.status}</p>
      `}
    `;

    container.appendChild(div);
  });
}

/* User View */
const ticketList = document.getElementById("ticketList");
if (ticketList) {
  renderTickets(ticketList);
}

/* Admin View */
const adminList = document.getElementById("adminList");
if (adminList) {
  renderTickets(adminList, true);

  adminList.addEventListener("change", function (e) {
    if (e.target.tagName === "SELECT") {
      const tickets = getTickets();
      tickets[e.target.dataset.index].status = e.target.value;
      saveTickets(tickets);
    }
  });

  adminList.addEventListener("click", function (e) {
    if (e.target.dataset.delete) {
      const tickets = getTickets();
      tickets.splice(e.target.dataset.delete, 1);
      saveTickets(tickets);
      renderTickets(adminList, true);
    }
  });
}

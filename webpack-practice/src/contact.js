export function buildContact() {
    const content = document.getElementById("content");

    const contactDiv = document.createElement("div");
    contactDiv.id = "contact";
    contactDiv.classList.add("page");

    const title = document.createElement("h1");
    title.textContent = "Contact Us";
    title.classList.add("title");

    const description = document.createElement("p");
    description.textContent =
        "We’d love to hear from you! Whether you have questions, feedback, or reservations, feel free to reach out.";

    const infoContainer = document.createElement("div");
    infoContainer.classList.add("contact-info");

    const phone = document.createElement("p");
    phone.textContent = "📞 Phone: (02) 8123 4567";

    const email = document.createElement("p");
    email.textContent = "📧 Email: cre8restaurant@email.com";

    const address = document.createElement("p");
    address.textContent =
        "📍 Address: 123 Creative Street, Bonifacio Global City, Taguig, Philippines";

    const hoursTitle = document.createElement("h2");
    hoursTitle.textContent = "Business Hours";

    const hoursList = document.createElement("ul");
    const hours = [
        "Monday – Thursday: 11:00 AM – 9:00 PM",
        "Friday – Saturday: 11:00 AM – 11:00 PM",
        "Sunday: 11:00 AM – 8:00 PM",
    ];

    hours.forEach(time => {
        const li = document.createElement("li");
        li.textContent = time;
        hoursList.appendChild(li);
    });

    infoContainer.append(phone, email, address);

    contactDiv.append(
        title,
        description,
        infoContainer,
        hoursTitle,
        hoursList
    );

    content.append(contactDiv);
}

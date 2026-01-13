export function buildHome(mainDiv) {
    // Title
    const restaurantTitle = document.createElement("h1");
    restaurantTitle.textContent = "Cre8 Restaurant!";
    restaurantTitle.classList.add("title");

    const tagline = document.createElement("p");
    tagline.textContent = "Where creativity meets flavor.";
    tagline.classList.add("tagline");

    const description = document.createElement("p");
    description.textContent =
        "Cre8 Restaurant offers a modern dining experience inspired by bold flavors, " +
        "fresh ingredients, and creative culinary techniques. Every dish is crafted to " +
        "deliver comfort with a twist.";
    description.classList.add("description");

    const hoursTitle = document.createElement("h2");
    hoursTitle.textContent = "Hours";

    const hoursList = document.createElement("ul");
    const hours = [
        "Monday – Thursday: 11:00 AM – 9:00 PM",
        "Friday – Saturday: 11:00 AM – 11:00 PM",
        "Sunday: 11:00 AM – 8:00 PM",
    ];

    hours.forEach(time => {
        const li = document.createElement("li");
        li.textContent = time;
        hoursList.append(li);
    });

    const cta = document.createElement("p");
    cta.textContent = "Visit us today and experience food reimagined.";
    cta.classList.add("cta");

    const homeDiv = document.createElement("div");
    homeDiv.id = "home";
    homeDiv.classList.add("page");

    homeDiv.append(
        restaurantTitle,
        tagline,
        description,
        hoursTitle,
        hoursList,
        cta
    );

    mainDiv.append(homeDiv);

    console.log("Home page loaded");
}

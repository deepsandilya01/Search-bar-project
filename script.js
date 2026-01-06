const arr = [
  {
    name: "Mountain Nature",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Forest Trees",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "City Night",
    image:
      "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Coffee Aesthetic",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Web Design",
    image:
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Pizza Food",
    image:
      "https://images.unsplash.com/photo-1548365328-8b849e6a0c50?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Burger Food",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Laptop Workspace",
    image:
      "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Street Photography",
    image:
      "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Sunset Sky",
    image:
      "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=900&q=80",
  },

  {
    name: "Coding Setup",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Minimal Desk",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Fruit Bowl",
    image:
      "https://images.unsplash.com/photo-1570197571499-166b36435e9f?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "3D Abstract Art",
    image:
      "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Mobile UI Design",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Animals of Town",
    image:
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Petals of Roses",
    image:
      "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Crowd of City",
    image:
      "https://images.unsplash.com/photo-1517732306149-e8f829eb588a?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Orange Peeled",
    image:
      "https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Apple Juice",
    image:
      "https://images.unsplash.com/photo-1576673442511-7e39b6545c87?auto=format&fit=crop&w=900&q=80",
  },

  {
    name: "Beach Waves",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Snow Mountains",
    image:
      "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Night Sky Stars",
    image:
      "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Ocean View",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Creative Workspace",
    image:
      "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Books Aesthetic",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Notebook Flatlay",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Interior Design",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Urban Architecture",
    image:
      "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Food Photography",
    image:
      "https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?auto=format&fit=crop&w=900&q=80",
  },

  {
    name: "Healthy Salad",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Tea Cup",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Music Headphones",
    image:
      "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Gaming Setup",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Car on Road",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Bike Rider",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },

  // Remaining to make 100 (unique but safe)
  {
    name: "Workspace Flatlay",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Creative Desk",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Laptop Coffee",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Workspace Dark",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Desk Setup",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Room Interior",
    image:
      "https://images.unsplash.com/photo-1505691723518-36a5ac3b2b8f?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Minimal Interior",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Desk Accessories",
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Creative Wall",
    image:
      "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=900&q=80",
  },
];

function showCards(data = arr) {
  let clutter = "";

  data.forEach((obj) => {
    clutter += `
      <div class="box">
        <img src="${obj.image}" alt="${obj.name}">
        <div class="caption">${obj.name}</div>
      </div>
    `;
  });

  document.querySelector(".container").innerHTML = clutter;
}

function handleSearch() {
  const input = document.querySelector("#searchinput");
  const searchBox = document.querySelector(".searchdata");
  const overlay = document.querySelector(".overlay");

  input.addEventListener("focus", () => {
    overlay.classList.remove("hidden");
  });

  input.addEventListener("blur", () => {
    setTimeout(() => {
      searchBox.classList.add("hidden");
      overlay.classList.add("hidden");
    }, 200);
  });

  input.addEventListener("input", () => {
    const value = input.value.toLowerCase().trim();

    if (value === "") {
      showCards(arr);
      searchBox.classList.add("hidden");
      return;
    }

    const filtered = arr.filter((obj) =>
      obj.name.toLowerCase().includes(value)
    );

    showCards(filtered);
    showSuggestions(filtered);
  });

  function showSuggestions(data) {
    let clutter = "";

    if (data.length === 0) {
      clutter = `<div class="res">No results found</div>`;
    } else {
      data.forEach((obj) => {
        clutter += `
          <div class="res flex gap-4 items-center">
            <i class="ri-search-line"></i>
            <span>${obj.name}</span>
          </div>
        `;
      });
    }

    searchBox.innerHTML = clutter;
    searchBox.classList.remove("hidden");
  }
}

handleSearch();
showCards();

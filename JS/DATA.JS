// ================= TREK DATA =================

const treks = [

    {
        id: "trek01",
        name: "Kedarkantha Trek",
        category: "Trekking",
        difficulty: "Beginner",
        location: "Uttarakhand",
        duration: "5 Days / 4 Nights",
        price: 6499,
        season: "December - April",
        image: "IMAGES/KEDARKANTHA.jpg",

        description: "Explore snowy mountain trails, beautiful pine forests and breathtaking Himalayan views.",

        facilities: [
            "Accommodation",
            "Meals",
            "Trek Guide",
            "Camping Equipment",
            "First Aid Support"
        ]
    },

    {
        id: "trek02",
        name: "Triund Trek",
        category: "Trekking",
        difficulty: "Beginner",
        location: "Himachal Pradesh",
        duration: "2 Days / 1 Night",
        price: 2499,
        season: "March - June",
        image: "IMAGES/TRIUND.jpg",

        description: "Enjoy scenic mountain trails and panoramic views of the Dhauladhar range.",

        facilities: [
            "Camping",
            "Meals",
            "Trek Guide",
            "First Aid Support"
        ]
    },

    {
        id: "trek03",
        name: "Valley of Flowers",
        category: "Trekking",
        difficulty: "Mid-Level",
        location: "Uttarakhand",
        duration: "6 Days / 5 Nights",
        price: 8499,
        season: "July - September",
        image: "IMAGES/VALLEY.jpg",

        description: "Discover colourful Himalayan flowers, waterfalls and beautiful mountain landscapes.",

        facilities: [
            "Accommodation",
            "Meals",
            "Trek Guide",
            "Local Transfers",
            "First Aid Support"
        ]
    },

    {
        id: "trek04",
        name: "Hampta Pass Trek",
        category: "Trekking",
        difficulty: "Mid-Level",
        location: "Himachal Pradesh",
        duration: "5 Days / 4 Nights",
        price: 9499,
        season: "June - September",
        image: "IMAGES/HAMPTA.jpg",

        description: "Experience dramatic mountain passes, green valleys and spectacular Himalayan scenery.",

        facilities: [
            "Camping",
            "Meals",
            "Trek Guide",
            "Camping Equipment",
            "First Aid Support"
        ]
    },

    {
        id: "trek05",
        name: "Kalsubai Trek",
        category: "Trekking",
        difficulty: "Mid-Level",
        location: "Maharashtra",
        duration: "1 Day",
        price: 1499,
        season: "June - February",
        image: "IMAGES/KALSUBAI.jpg",

        description: "Climb the highest peak in Maharashtra and experience the beauty of the Sahyadri mountains.",

        facilities: [
            "Breakfast",
            "Trek Guide",
            "Local Transfers",
            "First Aid Support"
        ]
    },

    {
        id: "trek06",
        name: "Goechala Trek",
        category: "Trekking",
        difficulty: "Hard-Level",
        location: "Sikkim",
        duration: "10 Days / 9 Nights",
        price: 18999,
        season: "April - May / October - November",
        image: "IMAGES/GOECHALA.jpg",

        description: "Experience a challenging Himalayan expedition with spectacular views of Kanchenjunga.",

        facilities: [
            "Accommodation",
            "Meals",
            "Trek Guide",
            "Camping Equipment",
            "Local Transfers",
            "First Aid Support"
        ]
    }

];


// ================= ADVENTURE DATA =================

const adventures = [

    {
        id: "adv01",
        name: "Rock Climbing",
        category: "Land Adventure",
        location: "Badami, Karnataka",
        duration: "Half Day",
        price: 1499,
        image: "IMAGES/ROCKCLIMBING.jpg",

        description: "Challenge yourself with an exciting outdoor rock climbing experience.",

        facilities: [
            "Instructor",
            "Climbing Equipment",
            "Safety Harness",
            "Helmet"
        ]
    },

    {
        id: "adv02",
        name: "Mountain Biking",
        category: "Land Adventure",
        location: "Manali, Himachal Pradesh",
        duration: "1 Day",
        price: 2499,
        image: "IMAGES/MOUNTAINBIKING.jpg",

        description: "Ride through scenic mountain roads and adventurous off-road trails.",

        facilities: [
            "Mountain Bike",
            "Helmet",
            "Instructor",
            "First Aid Support"
        ]
    },

    {
        id: "adv03",
        name: "River Rafting",
        category: "Water Adventure",
        location: "Rishikesh, Uttarakhand",
        duration: "2 Hours",
        price: 999,
        image: "IMAGES/RAFTING.jpg",

        description: "Experience thrilling river rapids surrounded by beautiful natural landscapes.",

        facilities: [
            "Rafting Equipment",
            "Life Jacket",
            "Helmet",
            "Rafting Guide"
        ]
    },

    {
        id: "adv04",
        name: "Scuba Diving",
        category: "Water Adventure",
        location: "Andaman Islands",
        duration: "Half Day",
        price: 3499,
        image: "IMAGES/SCUBA.jpg",

        description: "Discover colourful marine life and explore the underwater world.",

        facilities: [
            "Diving Instructor",
            "Diving Equipment",
            "Safety Briefing",
            "Breathing Equipment"
        ]
    },

    {
        id: "adv05",
        name: "Paragliding",
        category: "Air Adventure",
        location: "Bir Billing, Himachal Pradesh",
        duration: "15 - 30 Minutes",
        price: 2999,
        image: "IMAGES/PARAGLIDING.jpg",

        description: "Fly above beautiful mountains and experience breathtaking aerial views.",

        facilities: [
            "Tandem Pilot",
            "Flying Equipment",
            "Safety Harness",
            "Helmet"
        ]
    },

    {
        id: "adv06",
        name: "Skydiving",
        category: "Air Adventure",
        location: "Narnaul, Haryana",
        duration: "Half Day",
        price: 27499,
        image: "IMAGES/SKYDIVING.jpg",

        description: "Experience an unforgettable tandem skydiving adventure.",

        facilities: [
            "Tandem Instructor",
            "Parachute Equipment",
            "Safety Briefing",
            "Safety Equipment"
        ]
    }

];


// ================= COMBINE ALL PACKAGES =================

const allPackages = [...treks, ...adventures];
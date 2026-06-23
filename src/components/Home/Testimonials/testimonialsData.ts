import { Testimonial } from "@/types/testimonial";
import { siteConfig } from "@/config/site";

const brandName = siteConfig.brand.name;

const testimonialsData: Testimonial[] = [
  {
    review: `Great quality products at honest prices. Ordered a wireless mouse and notebooks—delivery was fast and packaging was neat. Will order again from ${brandName}.`,
    authorName: "Priya Sharma",
    authorImg: "/images/users/user-01.jpg",
    authorRole: "College Student",
    rating: 5,
  },
  {
    review: `Needed stationery and a power bank in a hurry. ${brandName} had everything under one roof. Cash on delivery made it so convenient. Highly recommend!`,
    authorName: "Rahul Verma",
    authorImg: "/images/users/user-02.jpg",
    authorRole: "Software Engineer",
    rating: 4.5,
  },
  {
    review: `Bought books and a few garments for my kids. Prices are really good and everything arrived in perfect condition. This is my go-to for daily essentials now.`,
    authorName: "Anita Krishnan",
    authorImg: "/images/users/user-03.jpg",
    authorRole: "Homemaker",
    rating: 5,
  },
  {
    review: `Simple website, no fuss. Found the exact USB hub I needed at a better price than other sites. UPI payment was smooth. Happy customer.`,
    authorName: "Vikram Singh",
    authorImg: "/images/users/user-01.jpg",
    authorRole: "Freelancer",
    rating: 4.5,
  },
  {
    review: `Ordered electronics and stationery multiple times. Quality is consistent and delivery is always on time. ${brandName} is reliable and affordable.`,
    authorName: "Kavitha Reddy",
    authorImg: "/images/users/user-02.jpg",
    authorRole: "Teacher",
    rating: 5,
  },
  {
    review: `Best place for gadgets and books at great prices. No hidden charges, and the checkout process is straightforward. Already recommended to my friends.`,
    authorName: "Arjun Mehta",
    authorImg: "/images/users/user-03.jpg",
    authorRole: "Entrepreneur",
    rating: 4.8,
  },
];

export default testimonialsData;

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  desc: string;
  details: string;
};
export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Wireless Mouse",
    price: 25,   
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80",
    desc: "Ergonomic design for all-day comfort.",
    details: "A wireless mouse offers greater convenience and flexibility compared to a wired one because it eliminates cable clutter and allows free movement without being restricted by wire length. This makes it ideal for clean desk setups, portable use with laptops, and presentations where you may need to control the cursor from a distance. It is also easier to carry while traveling, reduces tangling issues, and provides a more comfortable and organized workspace, especially when using multiple devices or working in limited space."
  },
  {
    id: "2",
    name: "Mechanical Keyboard",
    price: 50,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80",
    desc: "Satisfying tactile feedback with every keystroke.",
    details: "A mechanical keyboard offers a superior typing experience due to its individual mechanical switches, which provide better tactile feedback, faster response, and higher durability compared to regular membrane keyboards. This makes typing more accurate and comfortable, especially for long hours or coding tasks. Mechanical keyboards are also highly durable, often lasting for millions of keystrokes, and many allow customization of switches, keycaps, and lighting, making them ideal for both productivity and gaming."
  },
  {
    id: "3",
    name: "USB-C Hub",
    price: 35,
    image: "https://plus.unsplash.com/premium_photo-1761043248662-42f371ad31b4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    desc: "7-in-1 hub for all your connectivity needs.",
    details: "A USB-C hub greatly expands the connectivity of modern devices, especially laptops with limited ports, by allowing you to connect multiple peripherals like USB drives, monitors, keyboards, mice, and SD cards through a single port. It improves productivity by enabling multitasking, supports fast data transfer and charging, and often includes features like HDMI output for external displays, making it an essential accessory for work, presentations, and efficient workspace organization."
  },
  {
    id: "4",
    name: "Desk Lamp",
    price: 40,
    image: "https://plus.unsplash.com/premium_photo-1672166939591-b2547bd18fca?q=80&w=300&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    desc: "Adjustable brightness for any workspace.",
    details: "A desk lamp provides focused and adjustable lighting that improves visibility and reduces eye strain, especially during reading, studying, or working for long hours. It allows you to direct light exactly where needed, enhancing concentration and productivity while creating a comfortable workspace. Many desk lamps also offer brightness and color temperature control, helping to reduce fatigue and maintain better posture by ensuring proper illumination without harsh glare or shadows."
  },
];

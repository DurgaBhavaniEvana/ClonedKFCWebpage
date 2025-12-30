let orders=[
  {
    image:"https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/CHKZINGER.jpg?ver=75.87",
    name:"FREE CLASSIC ZINGER",
    amount:499
  },
  {
    image:"https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/ADDCHK99.jpg?ver=75.87",
    name:"2 PC HOT & CRISPY CHICKEN",
    amount:499
  },
  {
    image:"https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/BIGSAVE.jpg?ver=75.87",
    name:"UPTO RS 100 OFF",
    amount:699
  },
  {
    image:"https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/PHP75.jpg?ver=75.87",
    name:"RS 75 OFF",
    amount:599
  }
];

const footerData = {
  brand: {
    name: "KFC",
    logo: "https://images.ctfassets.net/wtodlh47qxpt/25FSYFuEtGct8NSrtpKe6d/b602f6fe0bf294e6a6dff5d7648bf594/KFC_Logo.svg?h=120&w=120&fm=webp&fit=fill"
  },

  columns: [
    {
      heading: "Legal",
      links: [
        "Terms and Conditions",
        "Privacy Center",
        "Disclaimer",
        "Caution Notice"
      ]
    },
    {
      heading: "KFC India",
      links: [
        "About KFC",
        "KFC Care",
        "Careers",
        "Our Golden Past",
        "Responsible Disclosure"
      ]
    },
    {
      heading: "KFC Food",
      links: [
        "Menu",
        "Order Lookup",
        "Gift Card",
        "Nutrition & Allergen"
      ]
    },
    {
      heading: "Support",
      links: [
        "Get Help",
        "Contact Us",
        "KFC Feedback",
        "Privacy Center"
      ]
    }
  ],

  extras: {
    findStore: {
      text: "Find a KFC",
      icon: "https://images.ctfassets.net/wtodlh47qxpt/6qgKpWUOIsrIiazhk3cdmF/d60b4c20be69bab1f939bf33348b67e9/Find_KFC.svg?h=15&w=11&fm=webp&fit=fill"
    },
    appLinks: [
      {
        name: "Google Play",
        icon: "https://images.ctfassets.net/wtodlh47qxpt/6BdZsyjLn64c06uCIE73d1/fb530f5d5231533b049463f6c7e8a2b1/google_play.svg?h=90&w=266&fm=webp&fit=fill",
        url: "#"
      },
      {
        name: "App Store",
        icon: "https://images.ctfassets.net/wtodlh47qxpt/em3mcMuAdXWlgucSJiTbS/d3ae7e51ed101d829e459355e255c47f/apple.svg?h=90&w=266&fm=webp&fit=fill",
        url: "#"
      }
    ]
  },

  socialLinks: [
    { name: "Instagram", icon: "https://images.ctfassets.net/wtodlh47qxpt/4ZHyPA2EeaoP3aqtNDriBA/463462a9c27b0aa585e12b21ce3766e0/Social_Insta_White.svg?h=60&w=60&fm=webp&fit=fill", url: "#" },
    { name: "Facebook", icon: "https://images.ctfassets.net/wtodlh47qxpt/dKiu2meLcfz2DNwsg7nZw/7194830b1ba6f25b158a23d6b2c4752c/Social_Facebook_White.svg?h=60&w=60&fm=webp&fit=fill", url: "#" },
    { name: "Twitter", icon: "https://images.ctfassets.net/wtodlh47qxpt/78z9x0WwdkdXwGVK726EKX/6599ca34ec88e2a6f46d7d94ed85a8ad/Social_Twitter_White.svg?h=60&w=60&fm=webp&fit=fill", url: "#" }
  ],

  copyright:
    "Copyright © KFC Corporation 2025 All rights reserved build pwa-2504-0-9_53cdc423"
}; 

export {orders,footerData};
// Site metadata shared between gatsby-config.js and the per-page Head
// exports (see src/components/Seo.js). Plain CommonJS so it can be
// required from gatsby-config.js and imported by webpack-bundled pages.
const siteMetadata = {
  title: "乃万 由芙子 | Yuko Noma",
  description:
    "ヨガ講師・瞑想家　乃万由芙子（Yuko Noma) のウェブサイト。自分の身体や心を正しく活かすことでより生き易く、より人と穏やかに繋がる為のヨーガや日常を伝えている。",
  author: "Daisuke Yukita",
  image: "/images/ogp.png",
  siteUrl: "https://yuukonoma.com",
};

module.exports = siteMetadata;

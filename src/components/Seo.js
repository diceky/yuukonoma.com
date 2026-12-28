/**
 * SEO head builder for Gatsby's built-in Head API.
 *
 * Each page exports a Head function that delegates to seoHead():
 *
 *   import { seoHead } from "../components/Seo";
 *
 *   export function Head() {
 *     return seoHead({ title: "Top" });
 *   }
 *
 * See https://www.gatsbyjs.com/docs/reference/built-in-components/gatsby-head/
 */
import React from "react";
import siteMetadata from "../site-metadata";
import ogp_image from "../images/ogp.png";

export function seoHead({ title, description = "", image }) {
  const metaDescription = description || siteMetadata.description;
  const siteUrl = siteMetadata.siteUrl;
  const defaultImage = `${siteUrl}${ogp_image}`;
  const fullTitle = title
    ? `${title} - ${siteMetadata.title}`
    : siteMetadata.title;

  return (
    <>
      <html lang="en" />
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content="website" />
      <meta
        property="og:image"
        content={image ? `${siteUrl}${image}` : defaultImage}
      />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content={siteMetadata.author || ""} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={metaDescription} />
    </>
  );
}
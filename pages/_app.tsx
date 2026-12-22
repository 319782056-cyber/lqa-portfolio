import type { AppProps } from "next/app";
import Head from "next/head";
import "../app/globals.css";
import "../app/dashboard.css";

export default function PortfolioApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <html lang="zh-CN" />
        <title>刘庆安｜经营数据分析作品集</title>
        <meta name="description" content="使用脱敏模拟数据展示经营总览、产品、门店、区域、利润、用户、库存、渠道、数据质量和销售情景分析。" />
        <link rel="icon" href="/lqa-portfolio/favicon.svg" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}

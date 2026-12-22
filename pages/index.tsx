import DashboardClient from "../app/dashboard-client";

export async function getStaticProps() {
  return { props: {} };
}

export default function PortfolioHome() {
  return <DashboardClient />;
}

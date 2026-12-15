import { getDataBlogCategories } from "@/api/get_requests";
import DashboardContainer from "@/containers/(admin)/dashboard";

const DashboardAdminPage = async () => {
  // const data = await getDataBlogCategories();
  // console.log("data---------: " , data);
  return <DashboardContainer />;
};
export default DashboardAdminPage;

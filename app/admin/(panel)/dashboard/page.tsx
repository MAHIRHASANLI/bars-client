import { getDataBlogCategories } from "@/api/blogs_requests";
import DashboardContainer from "@/containers/(admin)/dashboard";

const DashboardAdminPage = async () => {
  // const data = await getDataBlogCategories();
  // console.log("data---------: " , data);
  return <DashboardContainer />;
};
export default DashboardAdminPage;

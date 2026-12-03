import DepartmentPage, { getDepartmentMetadata } from '../department-page';
import { getDepartment } from '../departments-data';

const department = getDepartment('tech');

export const metadata = getDepartmentMetadata(department);

export default function TechPage() {
  return <DepartmentPage department={department} />;
}

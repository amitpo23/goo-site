import DepartmentPage, { getDepartmentMetadata } from '../department-page';
import { getDepartment } from '../departments-data';

const department = getDepartment('cfo');

export const metadata = getDepartmentMetadata(department);

export default function CfoPage() {
  return <DepartmentPage department={department} />;
}

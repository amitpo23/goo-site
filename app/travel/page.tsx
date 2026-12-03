import DepartmentPage, { getDepartmentMetadata } from '../department-page';
import { getDepartment } from '../departments-data';

const department = getDepartment('travel');

export const metadata = getDepartmentMetadata(department);

export default function TravelPage() {
  return <DepartmentPage department={department} />;
}

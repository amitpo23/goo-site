import DepartmentPage, { getDepartmentMetadata } from '../department-page';
import { getDepartment } from '../departments-data';

const department = getDepartment('real-estate');

export const metadata = getDepartmentMetadata(department);

export default function RealEstatePage() {
  return <DepartmentPage department={department} />;
}

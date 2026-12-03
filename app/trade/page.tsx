import DepartmentPage, { getDepartmentMetadata } from '../department-page';
import { getDepartment } from '../departments-data';

const department = getDepartment('trade');

export const metadata = getDepartmentMetadata(department);

export default function TradePage() {
  return <DepartmentPage department={department} />;
}

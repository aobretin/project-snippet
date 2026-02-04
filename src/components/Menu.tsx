import { Menu as MTWMenu, MenuHandler, MenuList } from '@material-tailwind/react';
import { boxShadowClass } from 'styles/reusable';

export default function Menu({
  handler,
  children,
}: {
  handler: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <MTWMenu>
      <MenuHandler>{handler}</MenuHandler>
      <MenuList className={`p-0 text-primary-gray-900 ${boxShadowClass}`}>{children}</MenuList>
    </MTWMenu>
  );
}

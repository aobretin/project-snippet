import { FormattedMessage, MessageDescriptor } from 'react-intl';

export default function EmptyResults({
  icon,
  title,
  paragraph,
  actions,
}: {
  icon?: React.ReactNode;
  title: MessageDescriptor;
  paragraph: MessageDescriptor;
  actions?: React.ReactNode;
}) {
  return (
    <div className="h-full pb-28">
      <div className="flex flex-col h-full">
        <div className="flex flex-col justify-center items-center h-full">
          <div className="flex flex-col justify-center items-center max-w-[500px]">
            {icon && <div className="w-[150px] h-[150px]">{icon}</div>}
            <FormattedMessage {...title} tagName="h1" />
            <p className="text-center leading-6 mt-1">
              <FormattedMessage {...paragraph} />
            </p>
            {actions}
          </div>
        </div>
      </div>
    </div>
  );
}

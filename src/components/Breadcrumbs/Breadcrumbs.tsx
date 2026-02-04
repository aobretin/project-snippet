import {
  Dispatch,
  ReactNode,
  SetStateAction,
  createContext,
  useContext,
  useLayoutEffect,
  useState,
} from 'react';
import { Link, Params, useMatches } from 'react-router';
import clsx from 'clsx';
import { Breadcrumbs as MTWBreadcrumbs } from '@material-tailwind/react';

import TruncatedText from 'components/TruncatedText/TruncatedText';
import { Handle } from 'router';

interface Match {
  id: string;
  pathname: string;
  params: Params<string>;
  data: unknown;
  handle: Handle;
}

export interface BreadcrumbsData {
  label: string;
  currentRoute: string;
  link: string;
  isDisabled?: boolean;
  previousParent?: string;
}

const useBreadcrumbsData = (): BreadcrumbsData[] => {
  const matches = useMatches() as Array<Match>;
  return matches
    .filter((match) => !!match.handle?.getCrumb)
    .map((match) => {
      const breadCrumbCustomName = getDataForDynamicBreadcrumb(match);

      return {
        label: match.handle.getCrumb(breadCrumbCustomName),
        previousParent: match.handle.previousParent,
        link: match.handle.getBreadcrumbPath?.() ?? match.pathname,
        currentRoute: location.pathname,
        isDisabled: match.handle.isDisabled,
      };
    });
};

const getDataForDynamicBreadcrumb = (match: Match): string | undefined => {
  const data = (match?.data as Record<string, { data: Record<string, string> }> | undefined)
    ?.data as Record<string, string> | undefined;

  // we need to cover the special role case where the role is nested in a role object
  const nameParent = (data?.role ?? data) as Record<string, string>;

  // we rely on the fact that if an entity exist it will have a name property
  return nameParent?.name || nameParent?.displayName;
};

export default function Breadcrumbs() {
  const breadcrumbs = useBreadcrumbsData();
  const [override] = useContext(breadcrumbContext);

  if (override) {
    return override;
  }

  if (breadcrumbs.length === 1) return <h1 className="pb-4">{breadcrumbs[0].label}</h1>;

  return (
    <MTWBreadcrumbs className="bg-transparent p-0 pb-2 text-title-5">
      {breadcrumbs.map(({ label, link, isDisabled, previousParent }, index) => {
        const isActive = index === breadcrumbs.length - 1;
        const shouldBeDisabled = isActive || isDisabled;
        const finalLink = previousParent ? `${link}${previousParent}` : link;

        const wrapBreadcrumbLink = (el: ReactNode) =>
          shouldBeDisabled ? (
            el
          ) : (
            <Link key={finalLink} to={finalLink}>
              {el}
            </Link>
          );
        return wrapBreadcrumbLink(
          <span
            key={`span-${finalLink}`}
            className={clsx(
              'text-gray-800 text-ellipsis whitespace-nowrap overflow-hidden max-w-[100rem]',
              {
                'hover:text-gray-500': !shouldBeDisabled,
                'opacity-60': isActive,
                'cursor-default': shouldBeDisabled,
              }
            )}
          >
            <TruncatedText text={label} />
          </span>
        );
      })}
    </MTWBreadcrumbs>
  );
}

type BreadcrumbContext = [ReactNode, Dispatch<SetStateAction<ReactNode>>];
const breadcrumbContext = createContext<BreadcrumbContext>([
  null,
  () => {
    /** */
  },
]);

export function BreadcrumbsProvider({ children }: { children: ReactNode }) {
  const breadcrumbState = useState<ReactNode>(null);
  return (
    <breadcrumbContext.Provider value={breadcrumbState}>{children}</breadcrumbContext.Provider>
  );
}

export function BreadcrumbsOverride({ children }: { children: ReactNode }) {
  const [_, setBreadcrumbs] = useContext(breadcrumbContext);
  useLayoutEffect(() => {
    setBreadcrumbs(children);
    return function cleanup() {
      setBreadcrumbs(null);
    };
  }, [setBreadcrumbs, children]);
  return null;
}

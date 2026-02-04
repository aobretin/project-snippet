import { createBrowserRouter, RouteObject, RouterProvider } from 'react-router';

import {
  CONNECTION_PROFILE_DETAILS,
  CONNECTION_PROFILES,
  CREATE_PROTECTION_RULE,
  DETECTION_RULE_GROUP_DETAILS,
  DETECTION_RULE_GROUP_PROFILE_DETAILS,
  EDIT_CONNECTION_PROFILE_DETAILS,
  EDIT_TRANSFORMATION,
  PROJECT_DETAILS,
  PROTECTION_POLICY,
  PROTECTION_RULE_DETAILS,
  PROTECTION_RULE_SET_DETAILS,
  ROLES_AND_PERMISSIONS,
  ROOT_LOADER,
  TAG_ASSIGNMENT_RULES,
  VARIANT_TWIN_DETAILS,
  PROJECT_DETAILS_FOR_JOB,
  VARIANT_TWIN_DETAILS_RISK_SCORE,
  CLASSIFICATION_PROFILE_SET_DETAILS,
} from './ids';
import { PREVIEW_OUTPUT, RESULT, SCORECARD, SCHEMA } from 'lib/constants';
import ConditionalRouteWrapper from './ConditionalRouteWrapper';

export interface Handle {
  getCrumb: (customName: string | undefined) => string;
  getBreadcrumbPath?: () => string;
  isDisabled?: boolean;
  // if we have special routes that need a different layout then we lose the parent,
  // and we can declare it here
  previousParent?: string;
}

// This is a temporary translation layer to help with migrating to react-router v7
// See: https://reactrouter.com/7.0.1/upgrading/router-provider
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function convert(m: any) {
  const { clientLoader, clientAction, default: Component, ...rest } = m;

  return {
    ...rest,
    loader: clientLoader,
    action: clientAction,
    Component: () => (
      // wrapper for feature flags
      <ConditionalRouteWrapper>
        <Component />
      </ConditionalRouteWrapper>
    ),
  };
}

// this will need to be configured and even moved maybe
// as again react router has changed dramatically how it works
// please refer to "https://reactrouter.com/en/main/routers/create-browser-router"
export const routes: RouteObject[] = [
  {
    id: ROOT_LOADER,
    lazy: () => import('./new_routes/root').then(convert),
    children: [
      {
        path: 'eula',
        lazy: () => import('./new_routes/eula/route').then(convert),
        children: [
          { path: ':oss', lazy: () => import('./new_routes/eula/:oss/route').then(convert) },
        ],
      },
      {
        path: 'audit/usage-report/:startDate/:endDate',
        // Not all routes need to use the route.tsx convention. For simple routes (no children) we can use a simplified convention.
        lazy: () => import('./new_routes/audit/usage-report').then(convert),
      },
      {
        lazy: () => import('./new_routes/layout').then(convert),
        children: [
          {
            path: '*',
            lazy: () => import('./new_routes/splat').then(convert),
          },
          {
            index: true,
            lazy: () => import('./new_routes/index').then(convert),
          },
          {
            path: 'projects',
            lazy: () => import('./new_routes/projects/layout').then(convert),
            children: [
              {
                index: true,
                lazy: () => import('./new_routes/projects/index').then(convert),
              },
              {
                path: 'create',
                lazy: () => import('./new_routes/projects/create/route').then(convert),
              },
              {
                id: PROJECT_DETAILS,
                path: ':projectId',
                lazy: () => import('./new_routes/projects/:projectId/route').then(convert),
                children: [
                  {
                    index: true,
                    lazy: () => import('./new_routes/projects/:projectId/index').then(convert),
                  },
                  {
                    path: 'edit',
                    lazy: () =>
                      import('./new_routes/projects/:projectId/edit/layout').then(convert),
                    children: [
                      {
                        index: true,
                        lazy: () =>
                          import('./new_routes/projects/:projectId/edit/index').then(convert),
                      },
                    ],
                  },
                  {
                    path: 'jobs',
                    lazy: () => import('./new_routes/projects/:projectId/jobs/route').then(convert),
                    children: [
                      {
                        index: true,
                        lazy: () =>
                          import('./new_routes/projects/:projectId/jobs/index').then(convert),
                      },
                      {
                        path: 'variant-twins',
                        lazy: () =>
                          import('./new_routes/projects/:projectId/jobs/variant-twins').then(
                            convert
                          ),
                      },
                      {
                        path: 'relink',
                        lazy: () =>
                          import('./new_routes/projects/:projectId/jobs/relink').then(convert),
                      },
                      {
                        path: 'reverse',
                        lazy: () =>
                          import('./new_routes/projects/:projectId/jobs/reverse').then(convert),
                      },
                    ],
                  },
                  {
                    path: 'datasets',
                    lazy: () =>
                      import('./new_routes/projects/:projectId/datasets/route').then(convert),
                    children: [
                      {
                        index: true,
                        lazy: () =>
                          import('./new_routes/projects/:projectId/datasets/index').then(convert),
                      },
                      {
                        path: 'preview/:dataSetId',
                        lazy: () =>
                          import('./new_routes/projects/:projectId/datasets/preview').then(convert),
                      },
                    ],
                  },
                  {
                    path: 'audit',
                    lazy: () => import('./new_routes/projects/:projectId/audit').then(convert),
                  },
                ],
              },
              {
                id: PROJECT_DETAILS_FOR_JOB,
                path: ':projectId',
                lazy: () => import('./new_routes/projects/:projectId/loader').then(convert),
                children: [
                  {
                    path: 'job',
                    lazy: () => import('./new_routes/projects/:projectId/job/layout').then(convert),
                    children: [
                      {
                        id: VARIANT_TWIN_DETAILS,
                        path: ':jobId/:jobType',
                        lazy: () =>
                          import(
                            './new_routes/projects/:projectId/job/:jobId/:jobType/layout'
                          ).then(convert),
                        children: [
                          {
                            id: VARIANT_TWIN_DETAILS_RISK_SCORE,
                            lazy: () =>
                              import(
                                './new_routes/projects/:projectId/job/:jobId/:jobType/route'
                              ).then(convert),
                            children: [
                              {
                                index: true,
                                lazy: () =>
                                  import(
                                    './new_routes/projects/:projectId/job/:jobId/:jobType/index'
                                  ).then(convert),
                              },
                              {
                                path: 'analyze',
                                lazy: () =>
                                  import(
                                    './new_routes/projects/:projectId/job/:jobId/:jobType/analyze/route'
                                  ).then(convert),
                                children: [
                                  {
                                    index: true,
                                    lazy: () =>
                                      import(
                                        './new_routes/projects/:projectId/job/:jobId/:jobType/analyze/index'
                                      ).then(convert),
                                  },
                                  {
                                    path: 'schema',
                                    lazy: () =>
                                      import(
                                        './new_routes/projects/:projectId/job/:jobId/:jobType/analyze/schema'
                                      ).then(convert),
                                  },
                                  {
                                    path: 'relationships',
                                    lazy: () =>
                                      import(
                                        './new_routes/projects/:projectId/job/:jobId/:jobType/analyze/relationships'
                                      ).then(convert),
                                  },
                                  {
                                    path: 'business-rules',
                                    lazy: () =>
                                      import(
                                        './new_routes/projects/:projectId/job/:jobId/:jobType/analyze/business-rules'
                                      ).then(convert),
                                  },
                                  {
                                    path: 'preview-input',
                                    lazy: () =>
                                      import(
                                        './new_routes/projects/:projectId/job/:jobId/:jobType/analyze/preview-input'
                                      ).then(convert),
                                  },
                                ],
                              },
                              {
                                path: 'configure',
                                lazy: () =>
                                  import(
                                    './new_routes/projects/:projectId/job/:jobId/:jobType/configure/route'
                                  ).then(convert),
                                children: [
                                  {
                                    index: true,
                                    lazy: () =>
                                      import(
                                        './new_routes/projects/:projectId/job/:jobId/:jobType/configure/index'
                                      ).then(convert),
                                  },
                                  {
                                    path: 'database',
                                    lazy: () =>
                                      import(
                                        './new_routes/projects/:projectId/job/:jobId/:jobType/configure/database'
                                      ).then(convert),
                                  },
                                  {
                                    path: PREVIEW_OUTPUT,
                                    lazy: () =>
                                      import(
                                        './new_routes/projects/:projectId/job/:jobId/:jobType/configure/preview-output'
                                      ).then(convert),
                                  },
                                ],
                              },
                              {
                                path: RESULT,
                                lazy: () =>
                                  import(
                                    './new_routes/projects/:projectId/job/:jobId/:jobType/result/route'
                                  ).then(convert),
                                children: [
                                  {
                                    index: true,
                                    lazy: () =>
                                      import(
                                        './new_routes/projects/:projectId/job/:jobId/:jobType/result/index'
                                      ).then(convert),
                                  },
                                  {
                                    path: SCORECARD,
                                    lazy: () =>
                                      import(
                                        './new_routes/projects/:projectId/job/:jobId/:jobType/result/scorecard'
                                      ).then(convert),
                                  },
                                  {
                                    path: SCHEMA,
                                    lazy: () =>
                                      import(
                                        './new_routes/projects/:projectId/job/:jobId/:jobType/result/schema'
                                      ).then(convert),
                                  },
                                  {
                                    path: PREVIEW_OUTPUT,
                                    lazy: () =>
                                      import(
                                        './new_routes/projects/:projectId/job/:jobId/:jobType/result/preview-output'
                                      ).then(convert),
                                  },
                                ],
                              },
                              {
                                path: 'exports',
                                lazy: () =>
                                  import(
                                    './new_routes/projects/:projectId/job/:jobId/:jobType/exports/route'
                                  ).then(convert),
                              },
                              {
                                path: 'audit',
                                lazy: () =>
                                  import(
                                    './new_routes/projects/:projectId/job/:jobId/:jobType/audit/route'
                                  ).then(convert),
                              },
                            ],
                          },
                          {
                            path: 'edit',
                            lazy: () =>
                              import(
                                './new_routes/projects/:projectId/job/:jobId/:jobType/edit'
                              ).then(convert),
                          },
                        ],
                      },
                      // This is really weird, but we need to have a duplicate entry here to break out of the normal :jobId/:jobType layout for this route
                      // <WEIRD>
                      {
                        path: ':jobId/:jobType',
                        lazy: () =>
                          import(
                            './new_routes/projects/:projectId/job/:jobId/:jobType/layout-configure'
                          ).then(convert),
                        children: [
                          {
                            id: EDIT_TRANSFORMATION,
                            path: 'configure/:transformationId',
                            lazy: () =>
                              import(
                                './new_routes/projects/:projectId/job/:jobId/:jobType/configure/:transformationId'
                              ).then(convert),
                          },
                        ],
                      },
                    ],
                  },
                  // </WEIRD>
                ],
              },
              {
                path: ':projectId',
                lazy: () =>
                  import('./new_routes/projects/:projectId/create-job-route').then(convert),
                children: [
                  {
                    path: 'create-job/:dataSetId?',
                    lazy: () => import('./new_routes/projects/:projectId/create-job').then(convert),
                  },
                  {
                    path: 'relink-job/',
                    lazy: () => import('./new_routes/projects/:projectId/relink-job').then(convert),
                  },
                ],
              },
            ],
          },
          {
            path: 'governance',
            lazy: () => import('./new_routes/governance/route').then(convert),
            children: [
              {
                index: true,
                lazy: () => import('./new_routes/governance/index').then(convert),
              },
              {
                lazy: () => import('./new_routes/governance/layout-structured').then(convert),
                children: [
                  {
                    index: true,
                    lazy: () => import('./new_routes/governance/index-structured').then(convert),
                  },
                  {
                    path: 'protection-rules',
                    lazy: () =>
                      import('./new_routes/governance/protection-rules/route').then(convert),
                  },
                  {
                    path: 'k-anonymity-rules',
                    lazy: () =>
                      import('./new_routes/governance/k-anonymity-rules/route').then(convert),
                  },
                  {
                    path: 'tag-assignment-rules',
                    lazy: () =>
                      import('./new_routes/governance/tag-assignment-rules/route').then(convert),
                  },
                  {
                    path: 'risk-score-rules',
                    lazy: () =>
                      import('./new_routes/governance/risk-score-rules/route').then(convert),
                  },
                ],
              },
              {
                lazy: () => import('./new_routes/governance/layout-unstructured').then(convert),
                children: [
                  {
                    index: true,
                    lazy: () => import('./new_routes/governance/index-unstructured').then(convert),
                  },
                  {
                    path: 'detection-profiles',
                    lazy: () =>
                      import('./new_routes/governance/detection-profiles/route').then(convert),
                  },
                  {
                    path: 'classification-profiles',
                    lazy: () =>
                      import('./new_routes/governance/classification-profiles/route').then(convert),
                  },
                  {
                    id: PROTECTION_POLICY,
                    path: 'protection-policies',
                    lazy: () => import('./new_routes/governance/protection-policies').then(convert),
                  },
                ],
              },
              // Again, we're duplicating a path here to escape from the governance layout
              {
                lazy: () =>
                  import('./new_routes/governance/tag-assignment-rules/layout').then(convert),
                children: [
                  {
                    path: 'tag-assignment-rules/add',
                    lazy: () =>
                      import('./new_routes/governance/tag-assignment-rules/add').then(convert),
                  },
                  {
                    id: TAG_ASSIGNMENT_RULES,
                    path: 'tag-assignment-rules/:tagAssignmentRuleId',
                    lazy: () =>
                      import('./new_routes/governance/tag-assignment-rules/edit').then(convert),
                  },
                ],
              },
              // And again, we need to escape the layout
              {
                lazy: () =>
                  import('./new_routes/governance/detection-profiles/layout-groupId').then(convert),
                children: [
                  {
                    path: 'detection-profiles/:groupId',
                    lazy: () =>
                      import('./new_routes/governance/detection-profiles/:groupId/layout').then(
                        convert
                      ),
                    children: [
                      {
                        index: true,
                        id: DETECTION_RULE_GROUP_DETAILS,
                        lazy: () =>
                          import('./new_routes/governance/detection-profiles/:groupId/index').then(
                            convert
                          ),
                      },
                      {
                        id: DETECTION_RULE_GROUP_PROFILE_DETAILS,
                        path: 'profile/:profileId',
                        lazy: () =>
                          import(
                            './new_routes/governance/detection-profiles/:groupId/profile/:profileId/layout'
                          ).then(convert),
                        children: [
                          {
                            index: true,
                            lazy: () =>
                              import(
                                './new_routes/governance/detection-profiles/:groupId/profile/:profileId/index'
                              ).then(convert),
                          },
                          {
                            path: 'natural-language',
                            lazy: () =>
                              import(
                                './new_routes/governance/detection-profiles/:groupId/profile/:profileId/natural-language'
                              ).then(convert),
                          },
                          {
                            path: 'regex',
                            lazy: () =>
                              import(
                                './new_routes/governance/detection-profiles/:groupId/profile/:profileId/regex'
                              ).then(convert),
                          },
                          {
                            path: 'list',
                            lazy: () =>
                              import(
                                './new_routes/governance/detection-profiles/:groupId/profile/:profileId/list'
                              ).then(convert),
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                lazy: () => import('./new_routes/governance/protection-rules/layout').then(convert),
                children: [
                  {
                    path: 'protection-rules/:protectionRuleSetId',
                    lazy: () =>
                      import(
                        './new_routes/governance/protection-rules/:protectionRuleSetId/layout'
                      ).then(convert),
                    children: [
                      {
                        index: true,
                        id: PROTECTION_RULE_SET_DETAILS,
                        lazy: () =>
                          import(
                            './new_routes/governance/protection-rules/:protectionRuleSetId/index'
                          ).then(convert),
                      },
                      {
                        id: CREATE_PROTECTION_RULE,
                        path: 'create-protection-rule',
                        lazy: () =>
                          import(
                            './new_routes/governance/protection-rules/:protectionRuleSetId/create-protection-rule'
                          ).then(convert),
                      },
                      {
                        id: PROTECTION_RULE_DETAILS,
                        path: 'protection-rule/:protectionRuleId',
                        lazy: () =>
                          import(
                            './new_routes/governance/protection-rules/:protectionRuleSetId/protection-rule'
                          ).then(convert),
                      },
                    ],
                  },
                ],
              },
              {
                lazy: () =>
                  import('./new_routes/governance/classification-profiles/layout').then(convert),
                children: [
                  {
                    path: 'classification-profiles/:classificationProfileSetId',
                    lazy: () =>
                      import(
                        './new_routes/governance/classification-profiles/:classificationProfileSetId/layout'
                      ).then(convert),
                    children: [
                      {
                        index: true,
                        id: CLASSIFICATION_PROFILE_SET_DETAILS,
                        lazy: () =>
                          import(
                            './new_routes/governance/classification-profiles/:classificationProfileSetId/index'
                          ).then(convert),
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            path: 'administration',
            lazy: () => import('./new_routes/administration/route').then(convert),
            children: [
              {
                lazy: () => import('./new_routes/administration/layout').then(convert),
                children: [
                  {
                    index: true,
                    lazy: () => import('./new_routes/administration/index').then(convert),
                  },
                  {
                    id: CONNECTION_PROFILES,
                    path: 'connection-profiles',
                    lazy: () =>
                      import('./new_routes/administration/connection-profiles/route').then(convert),
                  },
                  {
                    path: 'tag-management',
                    lazy: () => import('./new_routes/administration/tag-management').then(convert),
                  },
                  {
                    path: 'roles-and-permissions',
                    lazy: () =>
                      import('./new_routes/administration/roles-and-permissions/route').then(
                        convert
                      ),
                  },
                  {
                    path: 'user-management',
                    lazy: () =>
                      import('./new_routes/administration/user-management/route').then(convert),
                  },
                ],
              },
              {
                lazy: () =>
                  import('./new_routes/administration/roles-and-permissions/layout').then(convert),
                children: [
                  {
                    path: 'roles-and-permissions/add',
                    lazy: () =>
                      import('./new_routes/administration/roles-and-permissions/add').then(convert),
                  },
                  {
                    id: ROLES_AND_PERMISSIONS,
                    path: 'roles-and-permissions/:roleId',
                    lazy: () =>
                      import('./new_routes/administration/roles-and-permissions/edit').then(
                        convert
                      ),
                  },
                ],
              },
              {
                lazy: () =>
                  import('./new_routes/administration/connection-profiles/layout').then(convert),
                children: [
                  {
                    path: 'connection-profiles/:connectionProfileId',
                    lazy: () =>
                      import(
                        './new_routes/administration/connection-profiles/:connectionProfileId/route'
                      ).then(convert),
                    children: [
                      {
                        index: true,
                        id: CONNECTION_PROFILE_DETAILS,
                        lazy: () =>
                          import(
                            './new_routes/administration/connection-profiles/:connectionProfileId/index'
                          ).then(convert),
                      },
                      {
                        path: 'edit',
                        id: EDIT_CONNECTION_PROFILE_DETAILS,
                        lazy: () =>
                          import(
                            './new_routes/administration/connection-profiles/:connectionProfileId/edit'
                          ).then(convert),
                      },
                    ],
                  },
                  {
                    path: 'connection-profiles/create',
                    lazy: () =>
                      import('./new_routes/administration/connection-profiles/create').then(
                        convert
                      ),
                  },
                ],
              },
              {
                lazy: () =>
                  import('./new_routes/administration/user-management/manage-groups-layout').then(
                    convert
                  ),
                children: [
                  {
                    path: 'user-management/manage-groups',
                    lazy: () =>
                      import('./new_routes/administration/user-management/manage-groups').then(
                        convert
                      ),
                  },
                ],
              },
            ],
          },
          {
            path: 'audit',
            lazy: () => import('./new_routes/audit/route').then(convert),
          },
          {
            path: 'help',
            lazy: () => import('./new_routes/help/route').then(convert),
            children: [
              {
                path: 'eula',
                lazy: () => import('./new_routes/help/eula').then(convert),
                children: [
                  { path: ':oss', lazy: () => import('./new_routes/help/oss').then(convert) },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

export const CustomRouteProvider = () => {
  return <RouterProvider router={createBrowserRouter(routes)} />;
};

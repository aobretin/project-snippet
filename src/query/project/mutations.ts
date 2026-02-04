import { ProjectsApi } from 'api-gen';
import { ExtractedReturnType, ExtractedFirstArgument } from 'query';
import { useApi } from 'query/api';
import { UseMutationResult, useQueryClient, useMutation } from '@tanstack/react-query';

export const useCreateProject = (): UseMutationResult<
  ExtractedReturnType<ProjectsApi['addProject']>,
  unknown,
  ExtractedFirstArgument<ProjectsApi['addProject']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<ProjectsApi['addProject']>) => {
      const { data } = await api.projects.addProject(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getProjects', 'getProjectsInfinite'] });
    },
  });
};

export const useUpdateProject = (): UseMutationResult<
  ExtractedReturnType<ProjectsApi['updateProject']>,
  unknown,
  ExtractedFirstArgument<ProjectsApi['updateProject']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<ProjectsApi['updateProject']>) => {
      const { data } = await api.projects.updateProject(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getProjectById'] });
    },
  });
};

export const useDeleteProject = (): UseMutationResult<
  ExtractedReturnType<ProjectsApi['deleteProject']>,
  unknown,
  ExtractedFirstArgument<ProjectsApi['deleteProject']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<ProjectsApi['deleteProject']>) => {
      const { data } = await api.projects.deleteProject(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getProjects', 'getProjectsInfinite'] });
    },
  });
};

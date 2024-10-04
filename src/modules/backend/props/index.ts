import {
  getProps as getPagesProps,
  getPaths as getPagesPaths,
} from './pages.props';
import {
  getProps as getPropertiesProps,
  getPaths as getPropertiesPaths,
} from './properties.props';
import {
  getProps as getAgentsProps,
  getPaths as getAgentsPaths,
} from './agents.props';

export const GET_PATHS: any = {
  Pages: getPagesPaths,
  Properties: getPropertiesPaths,
  Agents: getAgentsPaths,
};

export const GET_PROPS: any = {
  Pages: getPagesProps,
  Properties: getPropertiesProps,
  Agents: getAgentsProps,
};

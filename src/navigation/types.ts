import type { NavigatorScreenParams } from '@react-navigation/native';

export type PlacementTabParamList = {
  Placement: undefined;
  Relocation: undefined;
  Stocktake: undefined;
  History: undefined;
  Settings: undefined;
};

export type TabParamList = PlacementTabParamList;

export type RootStackParamList = {
  Main: NavigatorScreenParams<TabParamList> | undefined;
  TagDetail: { epc: string };
  Diagnostics: undefined;
  Notifications: undefined;
  PendingPlacement: { epc: string };
  PlacementSettings: undefined;
};

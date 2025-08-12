// Type declarations for redux-persist
declare module 'redux-persist' {
    import { AnyAction, Reducer } from 'redux'
  
    export interface PersistConfig<S = any, RS = any, HSS = any, ESS = any> {
      key: string
      storage: any
      version?: number
      blacklist?: Array<string>
      whitelist?: Array<string>
      transforms?: Array<any>
      throttle?: number
      migrate?: (state: any, currentVersion: number) => Promise<any>
      stateReconciler?: any
      getStoredState?: (config: PersistConfig) => Promise<any>
      timeout?: number
      serialize?: boolean
      debug?: boolean
      keyPrefix?: string
    }
  
    export interface PersistState {
      version: number
      rehydrated: boolean
    }
  
    export interface PersistedState {
      _persist?: PersistState
    }
  
    export interface PersistPartial {
      _persist: PersistState
    }
  
    export const FLUSH: string
    export const REHYDRATE: string
    export const PAUSE: string
    export const PERSIST: string
    export const PURGE: string
    export const REGISTER: string
  
    export function persistReducer<S>(
      config: PersistConfig<S>,
      baseReducer: Reducer<S, AnyAction>
    ): Reducer<S & PersistPartial, AnyAction>
  
    export function persistStore(
      store: any,
      persistorOptions?: any,
      callback?: () => any
    ): any
  
    export function createMigrate(
      migrations: any,
      options?: any
    ): (state: any, currentVersion: number) => Promise<any>
  }
  
  declare module 'redux-persist/lib/storage' {
    const storage: any
    export default storage
  }
  
  declare module 'redux-persist/lib/storage/session' {
    const sessionStorage: any
    export default sessionStorage
  }
  
  declare module 'redux-persist/es/integration/react' {
    import { ComponentType, ReactNode } from 'react'
  
    export interface PersistGateProps {
      children?: ReactNode | ((bootstrapped: boolean) => ReactNode)
      loading?: ComponentType<any> | ReactNode | null
      onBeforeLift?(): void | Promise<void>
      persistor: any
      bootstrapped?: boolean
    }
  
    export class PersistGate extends ComponentType<PersistGateProps> {}
  }
  
  declare module 'redux-persist/integration/react' {
    export * from 'redux-persist/es/integration/react'
  }
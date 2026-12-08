declare module 'agendamiento/App' {
  import type { ComponentType } from 'react';
  import type { RemoteAppProps } from '@ips/shared-ui';
  const Remote: ComponentType<RemoteAppProps>;
  export default Remote;
}

declare module 'citas/App' {
  import type { ComponentType } from 'react';
  import type { RemoteAppProps } from '@ips/shared-ui';
  const Remote: ComponentType<RemoteAppProps>;
  export default Remote;
}

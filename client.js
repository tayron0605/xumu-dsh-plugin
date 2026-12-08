window.__ModuleLoader__.load({
  id: 'dsh-plugin-xumu',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NS = 'xumu';

    function XumuIcon({ size = 18 }) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: '1.6',
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': true,
        },
        h('path', { d: 'M5 20.5h14' }),
        h('path', { d: 'M7 20.5v-9c0-2.4 2-4.3 4.4-4.3h1.2c2.4 0 4.4 1.9 4.4 4.3v9' }),
        h('path', { d: 'M7 12h10M9 7.2 5.4 3.6M9.4 6.2l17-17' }),
        h('path', { d: 'M4 4.2 7.4 7.6' }),
      );
    }

    function GamePanel() {
      const base =
        typeof window !== 'undefined' && /^https?:$/i.test(window.location.protocol)
          ? window.location.origin
          : '';
      const src = `${base}/xumu-game/index.html`;
      return h(
        'div',
        {
          style: {
            width: '100%',
            height: '100%',
            minHeight: 0,
            overflow: 'hidden',
            background: 'var(--dsw-alias-bg-base, #f2eee4)',
          },
        },
        h('iframe', {
          src,
          title: '许木 · 木雕工坊',
          allow: 'autoplay; fullscreen; gamepad',
          style: {
            display: 'block',
            width: '100%',
            height: '100%',
            border: '0',
            background: '#f2eee4',
          },
        }),
      );
    }

    const zh = { panel: '许木' };
    const en = { panel: 'Xumu' };

    return {
      inject: ['slots', 'locale', 'layout'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'xumu-game: locale');
        const t = ctx.locale.bind(NS);
        ctx.slots.inject('main', () =>
          ctx.slots.register(
            {
              name: 'main',
              key: 'xumu',
              locale: NS,
            },
            GamePanel,
          ),
        );
        ctx.slots.inject('sidebar.panellist', () =>
          ctx.slots.register(
            {
              name: 'sidebar.panellist',
              id: 'xumu',
              order: 30,
              label: () => t('panel'),
              locale: NS,
            },
            XumuIcon,
          ),
        );
      },
    };
  },
});

// vite.config.mts
import { defineConfig } from "file:///D:/Projects/office_project/Luxedesign-SA-v2/node_modules/vite/dist/node/index.js";
import react from "file:///D:/Projects/office_project/Luxedesign-SA-v2/node_modules/@vitejs/plugin-react/dist/index.mjs";
import viteTsconfigPaths from "file:///D:/Projects/office_project/Luxedesign-SA-v2/node_modules/vite-tsconfig-paths/dist/index.mjs";
var vite_config_default = defineConfig({
  // depending on your application, base can also be "/"
  base: process.env.VITE_APP_BASE_NAME,
  plugins: [react(), viteTsconfigPaths()],
  define: {
    global: "window"
  },
  build: { chunkSizeWarningLimit: 1600 },
  resolve: {
    alias: [
      // { find: '', replacement: path.resolve(__dirname, 'src') },
      // {
      //   find: /^~(.+)/,
      //   replacement: path.join(process.cwd(), 'node_modules/$1')
      // },
      // {
      //   find: /^src(.+)/,
      //   replacement: path.join(process.cwd(), 'src/$1')
      // }
      // {
      //     find: 'assets',
      //     replacement: path.join(process.cwd(), 'src/assets')
      // }
    ]
  },
  server: {
    // this ensures that the browser opens upon server start
    open: true
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcubXRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiRDpcXFxcUHJvamVjdHNcXFxcb2ZmaWNlX3Byb2plY3RcXFxcTHV4ZWRlc2lnbi1TQS12MlwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiRDpcXFxcUHJvamVjdHNcXFxcb2ZmaWNlX3Byb2plY3RcXFxcTHV4ZWRlc2lnbi1TQS12MlxcXFx2aXRlLmNvbmZpZy5tdHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0Q6L1Byb2plY3RzL29mZmljZV9wcm9qZWN0L0x1eGVkZXNpZ24tU0EtdjIvdml0ZS5jb25maWcubXRzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSAndml0ZSc7XHJcbmltcG9ydCByZWFjdCBmcm9tICdAdml0ZWpzL3BsdWdpbi1yZWFjdCc7XHJcbmltcG9ydCB2aXRlVHNjb25maWdQYXRocyBmcm9tICd2aXRlLXRzY29uZmlnLXBhdGhzJztcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGRlZmluZUNvbmZpZyh7XHJcbiAgICAvLyBkZXBlbmRpbmcgb24geW91ciBhcHBsaWNhdGlvbiwgYmFzZSBjYW4gYWxzbyBiZSBcIi9cIlxyXG4gICAgYmFzZTogcHJvY2Vzcy5lbnYuVklURV9BUFBfQkFTRV9OQU1FLFxyXG4gICAgcGx1Z2luczogW3JlYWN0KCksIHZpdGVUc2NvbmZpZ1BhdGhzKCldLFxyXG4gICAgZGVmaW5lOiB7XHJcbiAgICAgICAgZ2xvYmFsOiAnd2luZG93J1xyXG4gICAgfSxcclxuICAgIGJ1aWxkOiB7IGNodW5rU2l6ZVdhcm5pbmdMaW1pdDogMTYwMCB9LFxyXG4gICAgcmVzb2x2ZToge1xyXG4gICAgICAgIGFsaWFzOiBbXHJcbiAgICAgICAgICAgIC8vIHsgZmluZDogJycsIHJlcGxhY2VtZW50OiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnc3JjJykgfSxcclxuICAgICAgICAgICAgLy8ge1xyXG4gICAgICAgICAgICAvLyAgIGZpbmQ6IC9efiguKykvLFxyXG4gICAgICAgICAgICAvLyAgIHJlcGxhY2VtZW50OiBwYXRoLmpvaW4ocHJvY2Vzcy5jd2QoKSwgJ25vZGVfbW9kdWxlcy8kMScpXHJcbiAgICAgICAgICAgIC8vIH0sXHJcbiAgICAgICAgICAgIC8vIHtcclxuICAgICAgICAgICAgLy8gICBmaW5kOiAvXnNyYyguKykvLFxyXG4gICAgICAgICAgICAvLyAgIHJlcGxhY2VtZW50OiBwYXRoLmpvaW4ocHJvY2Vzcy5jd2QoKSwgJ3NyYy8kMScpXHJcbiAgICAgICAgICAgIC8vIH1cclxuICAgICAgICAgICAgLy8ge1xyXG4gICAgICAgICAgICAvLyAgICAgZmluZDogJ2Fzc2V0cycsXHJcbiAgICAgICAgICAgIC8vICAgICByZXBsYWNlbWVudDogcGF0aC5qb2luKHByb2Nlc3MuY3dkKCksICdzcmMvYXNzZXRzJylcclxuICAgICAgICAgICAgLy8gfVxyXG4gICAgICAgIF1cclxuICAgIH0sXHJcbiAgICBzZXJ2ZXI6IHtcclxuICAgICAgICAvLyB0aGlzIGVuc3VyZXMgdGhhdCB0aGUgYnJvd3NlciBvcGVucyB1cG9uIHNlcnZlciBzdGFydFxyXG4gICAgICAgIG9wZW46IHRydWVcclxuICAgIH1cclxufSk7XHJcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBNlQsU0FBUyxvQkFBb0I7QUFDMVYsT0FBTyxXQUFXO0FBQ2xCLE9BQU8sdUJBQXVCO0FBRTlCLElBQU8sc0JBQVEsYUFBYTtBQUFBO0FBQUEsRUFFeEIsTUFBTSxRQUFRLElBQUk7QUFBQSxFQUNsQixTQUFTLENBQUMsTUFBTSxHQUFHLGtCQUFrQixDQUFDO0FBQUEsRUFDdEMsUUFBUTtBQUFBLElBQ0osUUFBUTtBQUFBLEVBQ1o7QUFBQSxFQUNBLE9BQU8sRUFBRSx1QkFBdUIsS0FBSztBQUFBLEVBQ3JDLFNBQVM7QUFBQSxJQUNMLE9BQU87QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBY1A7QUFBQSxFQUNKO0FBQUEsRUFDQSxRQUFRO0FBQUE7QUFBQSxJQUVKLE1BQU07QUFBQSxFQUNWO0FBQ0osQ0FBQzsiLAogICJuYW1lcyI6IFtdCn0K

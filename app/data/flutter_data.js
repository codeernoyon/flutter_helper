// English Comment: Flutter data with descriptions converted to English
export const flutterData = [
  {
    category: "MaterialApp",
    parameters: [
      {
        name: "home",
        desc: "Defines the first screen or widget to be displayed when the app starts.",
        code: "home: const HomeScreen()",
      },
      {
        name: "title",
        desc: "The name of the app shown in the task manager or recent apps list on Android and iOS.",
        code: "title: 'My Task Manager'",
      },
      {
        name: "debugShowCheckedModeBanner",
        desc: "Used to remove the red 'DEBUG' banner from the top-right corner of the screen.",
        code: "debugShowCheckedModeBanner: false",
      },
      {
        name: "theme",
        desc: "Sets the default design theme (colors, fonts, button styles) for the entire app.",
        code: "theme: ThemeData(\n  primarySwatch: Colors.blue,\n  useMaterial3: true\n)",
      },
      {
        name: "darkTheme",
        desc: "Defines how the app looks when the user enables dark mode on their device.",
        code: "darkTheme: ThemeData.dark()",
      },
      {
        name: "themeMode",
        desc: "Controls whether the app follows the system theme or stays in light/dark mode.",
        code: "themeMode: ThemeMode.system",
      },
      {
        name: "routes",
        desc: "Used to define the names of different pages (Named Routes) and their respective widgets.",
        code: "routes: {\n  '/login': (context) => LoginScreen(),\n  '/profile': (context) => ProfileScreen(),\n}",
      },
      {
        name: "initialRoute",
        desc: "Specifies which route the app should start with when using Named Routes.",
        code: "initialRoute: '/login'",
      },
      {
        name: "onGenerateRoute",
        desc: "Creates custom routing logic for handling dynamic routes or passing arguments.",
        code: "onGenerateRoute: (settings) {\n  if (settings.name == '/details') {\n    return MaterialPageRoute(builder: (_) => Details());\n  }\n  return null;\n}",
      },
      {
        name: "navigatorKey",
        desc: "Used to access the global navigator state or perform navigation without a BuildContext.",
        code: "navigatorKey: GlobalKey<NavigatorState>()",
      },
      {
        name: "builder",
        desc: "Used to wrap the navigator widget with additional widgets like global overlays or loading screens.",
        code: "builder: (context, child) {\n  return MediaQuery(\n    data: MediaQuery.of(context).copyWith(textScaleFactor: 1.0),\n    child: child!,\n  );\n}",
      },
      {
        name: "localizationsDelegates",
        desc: "Used to set up translation and localization for multi-language app support.",
        code: "localizationsDelegates: [\n  GlobalMaterialLocalizations.delegate,\n  GlobalWidgetsLocalizations.delegate,\n]",
      },
      {
        name: "supportedLocales",
        desc: "A list of languages and regions that the app officially supports.",
        code: "supportedLocales: [\n  Locale('en', 'US'),\n  Locale('bn', 'BD'),\n]",
      },
      {
        name: "checkerboardRasterCacheImages",
        desc: "Displays a checkerboard over cached images to help with performance debugging.",
        code: "checkerboardRasterCacheImages: true",
      },
      {
        name: "showSemanticsDebugger",
        desc: "Displays an overlay layer to check the accessibility semantics of the UI.",
        code: "showSemanticsDebugger: false",
      },
    ],
  },
  {
    category: "Scaffold",
    parameters: [
      {
        name: "appBar",
        desc: "Displays a fixed-height toolbar or header at the top of the screen.",
        code: "appBar: AppBar(\n  title: const Text('Dashboard'),\n  backgroundColor: Colors.blue,\n)",
      },
      {
        name: "body",
        desc: "The main content area of the screen, usually where the primary page UI is placed.",
        code: "body: const Center(\n  child: Text('Main Content Area'),\n)",
      },
      {
        name: "floatingActionButton",
        desc: "A circular button that floats above the content, typically used for the primary action.",
        code: "floatingActionButton: FloatingActionButton(\n  onPressed: () {},\n  child: const Icon(Icons.add),\n)",
      },
      {
        name: "floatingActionButtonLocation",
        desc: "Determines the position of the Floating Action Button on the screen.",
        code: "floatingActionButtonLocation: FloatingActionButtonLocation.centerFloat",
      },
      {
        name: "drawer",
        desc: "A navigation panel or menu that slides in from the left side of the screen.",
        code: "drawer: Drawer(\n  child: ListView(\n    children: const [DrawerHeader(child: Text('Menu'))],\n  ),\n)",
      },
      {
        name: "endDrawer",
        desc: "A navigation panel or menu that slides in from the right side of the screen.",
        code: "endDrawer: const Drawer()",
      },
      {
        name: "bottomNavigationBar",
        desc: "A bar at the bottom of the screen used for switching between primary app pages.",
        code: "bottomNavigationBar: BottomNavigationBar(\n  items: const [\n    BottomNavigationBarItem(icon: Icon(Icons.home), label: 'Home'),\n    BottomNavigationBarItem(icon: Icon(Icons.settings), label: 'Settings'),\n  ],\n)",
      },
      {
        name: "backgroundColor",
        desc: "Sets the background color of the entire screen or scaffold area.",
        code: "backgroundColor: Colors.grey[200]",
      },
      {
        name: "resizeToAvoidBottomInset",
        desc: "Controls whether the body widgets should resize to avoid the keyboard when it appears.",
        code: "resizeToAvoidBottomInset: true",
      },
      {
        name: "bottomSheet",
        desc: "Displays a persistent or temporary panel at the bottom of the screen.",
        code: "bottomSheet: Container(\n  height: 100,\n  color: Colors.white,\n  child: const Center(child: Text('Bottom Sheet')),\n)",
      },
      {
        name: "persistentFooterButtons",
        desc: "A set of buttons displayed at the bottom of the scaffold, above the navigation bar.",
        code: "persistentFooterButtons: [\n  ElevatedButton(onPressed: () {}, child: const Text('Save')),\n  ElevatedButton(onPressed: () {}, child: const Text('Cancel')),\n]",
      },
      {
        name: "extendBody",
        desc: "If true, the body widget extends to the bottom of the screen, behind the bottom navigation bar.",
        code: "extendBody: true",
      },
      {
        name: "extendBodyBehindAppBar",
        desc: "If true, the body widget extends behind the app bar to the very top of the screen.",
        code: "extendBodyBehindAppBar: true",
      },
    ],
  },
  {
    category: "Container",
    parameters: [
      {
        name: "alignment",
        desc: "Positions the child widget within the container (e.g., center, top-left, or bottom-right).",
        code: "alignment: Alignment.center",
      },
      {
        name: "padding",
        desc: "Creates empty space inside the container between the border and the child widget.",
        code: "padding: const EdgeInsets.all(20.0)",
      },
      {
        name: "margin",
        desc: "Creates empty space around the outside of the container, separating it from other widgets.",
        code: "margin: const EdgeInsets.symmetric(horizontal: 10, vertical: 5)",
      },
      {
        name: "color",
        desc: "Sets the background color of the container. (Cannot be used with 'decoration').",
        code: "color: Colors.blue",
      },
      {
        name: "width",
        desc: "Defines the width of the container in logical pixels.",
        code: "width: 200.0",
      },
      {
        name: "height",
        desc: "Defines the height of the container in logical pixels.",
        code: "height: 100.0",
      },
      {
        name: "decoration",
        desc: "Used to apply borders, border radius, shadows, gradients, and background colors.",
        code: "decoration: BoxDecoration(\n  color: Colors.white,\n  borderRadius: BorderRadius.circular(15),\n  border: Border.all(color: Colors.black, width: 2),\n)",
      },
      {
        name: "foregroundDecoration",
        desc: "Used to add a decoration layer on top of the child widget.",
        code: "foregroundDecoration: BoxDecoration(\n  border: Border.all(color: Colors.red),\n)",
      },
      {
        name: "constraints",
        desc: "Sets additional constraints on the child, such as minimum or maximum width and height.",
        code: "constraints: const BoxConstraints(\n  minWidth: 100,\n  maxWidth: 300,\n)",
      },
      {
        name: "transform",
        desc: "Used to rotate, skew, or translate the container using a matrix transformation.",
        code: "transform: Matrix4.rotationZ(0.1)",
      },
      {
        name: "transformAlignment",
        desc: "Sets the origin point for the transform (e.g., rotating from the center).",
        code: "transformAlignment: Alignment.center",
      },
      {
        name: "child",
        desc: "The primary widget contained within the container (e.g., Text, Image, or another Container).",
        code: "child: const Text('Hello Flutter')",
      },
      {
        name: "clipBehavior",
        desc: "Controls how the content is clipped if it overflows the container's boundaries.",
        code: "clipBehavior: Clip.antiAlias",
      },
    ],
  },
];

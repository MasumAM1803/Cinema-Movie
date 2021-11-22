<template>
  <v-app>
    <!-- Sidebar -->
    <v-navigation-drawer app v-model="drawer" hide-overlay temporary>
      <v-list>
        <v-list-item v-if="!guest">
          <v-list-item-avatar>
            <v-img src="https://randomuser.me/api/portraits/men/78.jpg"></v-img>
          </v-list-item-avatar>
          <v-list-item-content>
            <v-list-item-title>Guest (Prototype)</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <!-- <div class="pa-2" v-if="guest">
          <v-btn class="mb-1" block color="primary" @click="login">
            <v-icon left>mdi-lock</v-icon>Login
          </v-btn>
        </div> -->

        <v-divider></v-divider>

        <v-list-item
          v-for="(item, index) in menus"
          :key="`menu-${index}`"
          :to="item.route"
        >
          <v-list-item-content>
            <v-list-item-title>{{ item.title }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>

      <v-list-item
        v-for="(item, index) in movies"
        :key="`menu-${index}`"
        :to="item.route"
      >
        <v-list-item-content>
          <v-list-item-title>{{ item.title }}</v-list-item-title>
        </v-list-item-content>
      </v-list-item>

      <!-- <template v-slot:append v-if="!guest">
        <div class="pa-2">
          <v-btn block color="red" dark @click="logout">
            <v-icon left>mdi-lock</v-icon>Logout
          </v-btn>
        </div>
      </template> -->
    </v-navigation-drawer>

    <!-- TopNav -->
    <v-app-bar app color="white" sticky elevate-on-scroll>
      <v-app-bar-nav-icon
        class="hidden-md-and-up"
        @click.stop="drawer = !drawer"
      ></v-app-bar-nav-icon>
      <v-toolbar-title>
        <v-btn href="/" id="logo" color="black" depressed text
          ><h3>Cinema Movie</h3></v-btn
        >
      </v-toolbar-title>

      <v-spacer></v-spacer>

      <div class="hidden-sm-and-down">
        <v-list class="d-flex align-center">
          <v-list-item
            v-for="(item, index) in menus"
            :key="`menu-${index}`"
            :to="item.route"
          >
            <v-list-item-content>
              <v-list-item-title>{{ item.title }}</v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list>
      </div>

      <div class="hidden-sm-and-down">
        <v-menu open-on-hover bottom :offset-y="true">
          <template v-slot:activator="{ on, attrs }">
            <v-btn text large v-bind="attrs" v-on="on">Movies</v-btn>
          </template>
          <v-list class="align-center">
            <v-list-item
              v-for="(item, index) in movies"
              :key="`menu-${index}`"
              :to="item.route"
            >
              <v-list-item-content>
                <v-list-item-title>{{ item.title }}</v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </v-list>
        </v-menu>
      </div>

      <div class="hidden-sm-and-down">
        <v-list class="d-flex align-center">
          <v-list-item v-if="!guest">
            <v-menu left bottom :offset-y="true">
              <template v-slot:activator="{ on, attrs }">
                <v-btn icon v-bind="attrs" v-on="on">
                  <v-list-item-avatar>
                    <v-img
                      src="https://randomuser.me/api/portraits/men/78.jpg"
                    ></v-img>
                  </v-list-item-avatar>
                </v-btn>
              </template>
              <v-list>
                <v-list-item>
                  <v-list-item-title>Guest (Prototype)</v-list-item-title>
                </v-list-item>
                <v-list-item>
                  <!-- <v-list-item-title>
                    <v-btn @click="logout">
                      <v-icon>mdi-lock</v-icon>Logout
                    </v-btn>
                  </v-list-item-title> -->
                </v-list-item>
              </v-list>
            </v-menu>
          </v-list-item>

          <!-- <div class="pa-1 d-flex align-center" v-if="guest">
            <v-btn @click="login" text large>Login</v-btn>
          </div> -->
        </v-list>
      </div>
    </v-app-bar>

    <!-- Sizes your content based upon application components -->
    <v-main>
      <!-- Provides the application the proper gutter -->
      <v-container fluid>
        <!-- If using vue-router -->
        <router-view></router-view>
      </v-container>
    </v-main>

    <!-- <v-footer app>
      <v-container class="text-center"> &copy; Ma'sum AM </v-container>
    </v-footer> -->
  </v-app>
</template>

<script>
export default {
  name: "App",

  components: {},

  data: () => ({
    drawer: false,
    guest: true,
    menus: [{ title: "Home", icon: "mdi-home", route: "/" }],
    movies: [
      { title: "Now Playing", icon: "mdi-movie", route: "/nowplaying" },
      { title: "Top Rated", icon: "mdi-movie", route: "/toprated" },
      { title: "Upcoming", icon: "mdi-movie", route: "/upcoming" },
      { title: "Popular", icon: "mdi-movie", route: "/popular" },
    ],
  }),

  // methods: {
  //   login() {
  //     this.guest = false;
  //   },
  //   logout() {
  //     this.guest = true;
  //   },
  // },
};
</script>

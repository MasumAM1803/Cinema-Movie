<template>
  <v-container>
    <h1 class="ma-0 pa-0 text-center">WELCOME TO CINEMA MOVIE</h1>
    <br />
    <v-layout>
      <v-row class="justify-center">
        <v-col xs="12" sm="6" md="7" lg="8">
          <v-row>
            <movie-list-component
              v-for="movie in movies.slice(0, 6)"
              :key="`movie` + movie.id"
              :movie="movie"
            ></movie-list-component>
          </v-row>
          <v-container class="mt-2">
            <v-btn class="float-right mb-4" dark href="/nowplaying"
              >More ...</v-btn
            >
          </v-container>
        </v-col>
        <v-col>
          <side-bar
            :upcoming="upcoming"
            :top_rated="top_rated"
            :popular="popular"
          ></side-bar>
        </v-col>
      </v-row>
    </v-layout>
  </v-container>
</template>

<script>
import MovieListHomeComponent from "../components/MovieListHomeComponent.vue";
import SiderBar from "../components/SideBar.vue";

export default {
  data: () => ({
    apiDomain: "https://api.themoviedb.org/3",
    api_key: "edae0c763f1316a12eab1840e4f327d0",
    language_api: "&language=en-US",
    movies: [],
    upcoming: [],
    top_rated: [],
    popular: [],
  }),

  components: {
    "movie-list-component": MovieListHomeComponent,
    "side-bar": SiderBar,
  },

  methods: {
    getListNowPlayingMovie() {
      const config = {
        method: "GET",
        url:
          this.apiDomain +
          "/movie/now_playing?api_key=" +
          this.api_key +
          this.language_api,
      };

      this.axios(config)
        .then((response) => {
          this.movies = response.data.results;
        })
        .catch((error) => {
          alert("Error" + error);
        });
    },

    getListUpcomingMovie() {
      const config = {
        method: "GET",
        url:
          this.apiDomain +
          "/movie/upcoming?api_key=" +
          this.api_key +
          this.language_api,
      };

      this.axios(config)
        .then((response) => {
          this.upcoming = response.data.results;
        })
        .catch((error) => {
          alert("Error" + error);
        });
    },

    getListTopRatedMovie() {
      const config = {
        method: "GET",
        url:
          this.apiDomain +
          "/movie/top_rated?api_key=" +
          this.api_key +
          this.language_api,
      };

      this.axios(config)
        .then((response) => {
          this.top_rated = response.data.results;
        })
        .catch((error) => {
          alert("Error" + error);
        });
    },

    getListPopularMovie() {
      const config = {
        method: "GET",
        url:
          this.apiDomain +
          "/movie/popular?api_key=" +
          this.api_key +
          this.language_api,
      };

      this.axios(config)
        .then((response) => {
          this.popular = response.data.results;
        })
        .catch((error) => {
          alert("Error" + error);
        });
    },
  },

  created() {
    this.getListNowPlayingMovie();
    this.getListUpcomingMovie();
    this.getListTopRatedMovie();
    this.getListPopularMovie();
  },
};
</script>
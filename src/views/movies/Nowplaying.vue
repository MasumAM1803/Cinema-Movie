<template>
  <v-container>
    <h1 class="ma-0 pa-0 text-center">NOW PLAYING MOVIE</h1>
    <br />
    <v-layout>
      <v-row class="justify-center">
        <movie-list-component
          v-for="movie in movies"
          :key="`movie` + movie.id"
          :movie="movie"
        ></movie-list-component>
      </v-row>
    </v-layout>
  </v-container>
</template>

<script>
import MovieListComponent from "../../components/MovieListComponent.vue";
export default {
  data: () => ({
    apiDomain: "https://api.themoviedb.org/3",
    api_key: "edae0c763f1316a12eab1840e4f327d0",
    language_api: "&language=en-US",
    movies: [],
    page: 0,
    lengthPage: 3,
    perPage: 0,
    itemsPerPage: 6,
  }),

  components: {
    "movie-list-component": MovieListComponent,
  },

  methods: {
    go() {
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
          this.page = response.data.page;
        })
        .catch((error) => {
          alert("Error" + error);
        });
    },
  },

  created() {
    this.go();
  },
};
</script>
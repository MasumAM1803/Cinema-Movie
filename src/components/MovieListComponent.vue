<template>
  <v-col cols="12" sm="6" md="4" lg="3">
    <v-card :to="'/detail-movie/' + movie.id" max-width="365px">
      <v-img
        :src="imageDomain + movie.poster_path"
        class="white--text"
        width="100%"
        style="background-color: rgba(102, 102, 102, 0.35)"
      >
        <v-card-title class="fill-height align-end">
          <div style="background-color: rgba(0, 0, 0, 0.5)">
            {{ movie.title }}
          </div>
        </v-card-title>
      </v-img>
      <v-card-actions>
        <v-progress-linear color="blue-grey" height="7"></v-progress-linear>
      </v-card-actions>
      <v-card-actions style="font-size: 1em">
        <v-chip class="warning">Rating : {{ movie.vote_average }}</v-chip>
        <v-spacer></v-spacer>
        <v-chip class="primary">Release : {{ movie.release_date }}</v-chip>
      </v-card-actions>
    </v-card>
  </v-col>
</template>

<script>
export default {
  data() {
    return {
      apiDomain: "https://api.themoviedb.org/3",
      api_key: "edae0c763f1316a12eab1840e4f327d0",
      language_api: "&language=en-US",
      imageDomain: "https://image.tmdb.org/t/p/w500",
    };
  },
  props: ["movie"],
};
</script>
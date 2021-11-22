<template>
  <v-container>
    <div class="text-center">
      <h1>{{ movieDetail.original_title }}</h1>
      <h2>{{ movieDetail.tagline }}</h2>
    </div>
    <hr />
    <v-row class="mb-4 mt-4">
      <v-col class="col-sm-6">
        <v-img :src="imageDomain + movieDetail.poster_path" width="100%" />
      </v-col>  
      <v-col class="col-sm-6">
        <!-- GENRE -->
        <div class="font-weight-bold">Genres</div>
        <v-list d-flex>
          <span
            v-for="(movie, index) in movieDetail.genres"
            :key="`movie-${index}`"
          >
            <v-chip color="primary" class="mr-2"> {{ movie.name }}</v-chip>
          </span>
        </v-list>

        <!-- RATE -->
        <div class="font-weight-bold mt-4">Rate</div>
        <p style="font-size: 16px">
          {{ movieDetail.vote_average }}
        </p>

        <!-- RELEASE DATE -->
        <div class="font-weight-bold mt-4">Release Date</div>
        <p>
          {{ movieDetail.release_date }}
        </p>

        <!-- PRODUCTION COMPANY -->
        <div class="font-weight-bold mt-4">Production Company</div>
        <v-list d-flex>
          <span
            v-for="(company, index) in movieDetail.production_companies"
            :key="`company-${index}`"
          >
            <p color="primary">{{ company.name }}</p>
          </span>
        </v-list>

        <!-- PRODUCTION COUNTRIES -->
        <div class="font-weight-bold">Production Country</div>
        <v-list d-flex>
          <span
            v-for="(company, index) in movieDetail.production_countries"
            :key="`company-${index}`"
          >
            <p color="primary">{{ company.name }}</p>
          </span>
        </v-list>

        <div class="font-weight-bold">Overview</div>
        <p>
          {{ movieDetail.overview }}
        </p>
      </v-col>
    </v-row>

    <!-- VIDEOS TRAILER -->
    <hr />
    <div class="mt-4 mb-4">
      <h2 class="text-center">TRAILER</h2>
      <v-row class="mt-2">
        <v-col
          v-for="(video, index) in videos.slice(0, 6)"
          :key="`video-${index}`"
          class="col-12 col-lg-6 col-sm-6"
        >
          <iframe
            title="Video Trailer"
            :src="videoURL + video.key"
            allowfullscreen
            width="100%"
            height="305"
          ></iframe>
        </v-col>
      </v-row>
    </div>

    <!-- SIMILAR MOVIES -->
    <hr />
    <div class="mt-4 text-center">
      <h2 class="text-center">SIMILAR MOVIES</h2>
      <v-row class="mt-2">
        <v-col
          v-for="(movies, index) in similar_movies"
          :key="`movies-${index}`"
          class="col-12 col-lg-6 col-md-6 col-sm-12"
        >
          <v-btn @click="toTheAnotherMovies(movies.id)">
            {{ movies.title }}
          </v-btn>
        </v-col>
      </v-row>
    </div>
  </v-container>
</template>

<script>
export default {
  name: "DetailMovie",
  data() {
    return {
      movieId: this.$route.params.movieId,
      apiDomain: "https://api.themoviedb.org/3",
      api_key: "edae0c763f1316a12eab1840e4f327d0",
      language_api: "&language=en-US",
      imageDomain: "https://image.tmdb.org/t/p/w500",
      videoURL: "https://www.youtube.com/embed/",
      movieDetail: [],
      videos: [],
      similar_movies: [],
    };
  },
  methods: {
    getDetailMovie() {
      const config = {
        method: "GET",
        url:
          this.apiDomain +
          "/movie/" +
          this.movieId +
          "?api_key=" +
          this.api_key +
          this.language_api,
      };
      this.axios(config)
        .then((response) => {
          this.movieDetail = response.data;
        })
        .catch((error) => {
          console.log(error);
        });
    },

    getMovie() {
      const config = {
        method: "GET",
        url:
          this.apiDomain +
          "/movie/" +
          this.movieId +
          "/videos?api_key=" +
          this.api_key +
          this.language_api,
      };
      this.axios(config)
        .then((response) => {
          this.videos = response.data.results;
        })
        .catch((error) => {
          console.log(error);
        });
    },

    getSimilarMovie() {
      const config = {
        method: "GET",
        url:
          this.apiDomain +
          "/movie/" +
          this.movieId +
          "/similar?api_key=" +
          this.api_key +
          this.language_api,
      };
      this.axios(config)
        .then((response) => {
          this.similar_movies = response.data.results;
        })
        .catch((error) => {
          console.log(error);
        });
    },

    toTheAnotherMovies(id) {
      this.$router.push("/detail-movie/" + id);
      location.reload();
    },
  },

  created: function () {
    this.getDetailMovie();
    this.getMovie();
    this.getSimilarMovie();
  },

};
</script>
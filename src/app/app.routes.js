(function () {
    'use strict';

    angular
        .module('app')
        .config(config);

    function config($locationProvider, $routeProvider) {
        // AngularJS 1.6+ usa '#!' por defecto; mantener las rutas '#/'
        $locationProvider.hashPrefix('');

        $routeProvider
            .when('/', {
                templateUrl: 'app/bayesiana/bayesiana.html',
                controller: 'Bayesiana',
                controllerAs: 'vm'
            })
            .when('/inferir',{
                templateUrl: 'app/inferencia/inferencia.html',
                controller: 'Inferencia',
                controllerAs: 'vm'
            })
            .otherwise({
                redirectTo: '/'
            });
    }
})();
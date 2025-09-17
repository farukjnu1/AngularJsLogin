var app = angular.module('homeapp', []);

app.controller("DashboardController", function ($scope) {
    $scope.btntext = "Login";
    $scope.logout = function () {
        localStorage.setItem('isLoggedIn', '0');
        window.location.href = '/Home/index';
    };
    
    $scope.init = function () {
        var isLoggedIn = localStorage.getItem('isLoggedIn');
        if (isLoggedIn !== '1') {
            window.location.href = '/Home/index';
        }
    };
});
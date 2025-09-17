var app = angular.module('homeapp', []);

app.controller("HomeController", function ($scope, $http) {
    $scope.btntext = "Login";
    $scope.login = function () {
        $scope.btntext = "Please wait..!";
        $http({
            method: "POST",
            url: '/Home/userlogin',
            data: $scope.user
        }).then(function (res) {
            $scope.btntext = 'Login';
            localStorage.setItem('isLoggedIn', res.data);
            if (res.data === '1') {
                window.location.href = '/Home/dashboard';
            }
            else {
                alert(res.data);
            }
            $scope.user = null;
        }).error(function () {
            alert('failed');
        });
    };
});
using AngularJsLogin.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace AngularJsLogin.Controllers
{
    public class HomeController : Controller
    {
        DatabaseAccessLayer.DB dbLayer = new DatabaseAccessLayer.DB();

        // GET: Home
        public ActionResult Index()
        {
            return View();
        }

        public ActionResult dashboard()
        {
            return View();
        }

        public JsonResult userlogin(User model)
        {
            string result = Convert.ToString(dbLayer.Userlogin(model));
            if (result == "1")
            {
                Session["user"] = model.Email;
            }
            else
            {
                result = "Email or Password is wrong";
            }

            return Json(result, JsonRequestBehavior.AllowGet);
        }

    }
}
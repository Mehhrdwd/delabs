"use strict";

/*===================================
@ common
===================================*/
var common = {
  stage: { width: 0, height: 0, top: 0 },

  gnb: null,
  header: null,
  view: null,
  container: null,
  pageCur: -1,
  scrollBarWidth: 0,
  gameVideo: [],
  gameVideoThumbState: true,

  init: function () {
    this.gnb = $("#gnb");
    this.header = $("#header");
    this.view = $("#view");
    this.container = $("#container");
    // common.container.css({
    //   "padding-right": $WINDOW.getScrollBarWidth() + "px",
    // });

    $(document).on("mouseenter mouseleave", ".dropdown-select", function (e) {
      var $parents = $(this);
      var $nav = $parents.find(".btn-dropdown-nav");
      var $container = $parents.find(".dropdown-select-inner");

      if (e.type == "mouseenter") {
        $parents.addClass("actived");
        $container.css({
          height:
            $nav.outerHeight() +
            $parents.find(".dropdown-list").outerHeight() +
            "px",
        });
      } else if (e.type == "mouseleave") {
        $parents.removeClass("actived");
        $container.attr("style", "");
      } else if (e.type == "click") {
        if ($parents.hasClass("actived")) {
          $parents.removeClass("actived");
          $container.attr("style", "");
        } else {
          $parents.addClass("actived");
          $container.css({
            height:
              $nav.outerHeight() +
              $parents.find(".dropdown-list").outerHeight() +
              "px",
          });
        }
      }
    });

    // 탑버튼 클릭 이벤트
    $(document).on("click", ".btn-page-top", function () {
      $("html, body")
        .stop()
        .animate({ scrollTop: 0 }, { queue: false, duration: 600 });
    });

    // 게임 영역 동영상 재생 관련 이벤트
    $(".game")
      .find(".game-group")
      .each(function () {
        if ($(this).find(".video").length > 0) {
          var _video = new video({
            el: $(this).find(".video-parents"),
            loop: true,
            autoPlay: true,
            resize: false,
            onPlay: function () {},
            onPause: function () {},
            onEnd: function () {},
            onError: function () {},
            onInit: function () {},
            onLoadedData: function () {},
          });
          common.gameVideo.push(_video);
        }
      });

    // 게임영역 마우스 오버시 설명 노출
    $(".game-item").mouseenter(function () {
      $(this)
        .children(".game-text-wrap")
        .stop()
        .slideDown(400)
        .css("display", "block");
    });
    $(".game-item").mouseleave(function () {
      $(this).children(".game-text-wrap").stop().slideUp(100);
    });

    // 메뉴바 클릭 이벤트
    $(document).on("click", ".btn-menu-nav", function () {
      var $index = $(this).parent().index();
      var $element = common.view.find(".sections").eq($index);
      var $targetY;

      if ($element.innerHeight() <= common.stage.height) {
        $targetY =
          $element.offset().top +
          $element.innerHeight() -
          common.stage.height -
          10;
        console.log($targetY);
      } else {
        $targetY = $element.offset().top + 10;
      }

      $("html, body")
        .stop()
        .animate({ scrollTop: $targetY }, { queue: false, duration: 600 });

      if (common.header.hasClass("actived")) {
        common.header.removeClass("actived");
        $("html").removeClass("fix");
      }
    });
  },

  // 탑버튼 이벤트 2??
  pageTopSort: function () {
    $("html, body")
      .stop()
      .animate({ scrollTop: 0 }, { queue: false, duration: 600 });
  },
  ready: function () {
    common.resize();
    common.scroll();
    common.animation.init();
    setTimeout(function () {
      common.start();
    }, 1000);
  },
  load: function () {},
  resize: function () {
    common.stage.width =
      window.innerWidth ||
      document.documentElement.clientWidth ||
      document.body.clientWidth;
    common.stage.height =
      window.innerHeight ||
      document.documentElement.clientHeight ||
      document.body.clientHeight;
    common.stage.top =
      window.scrollTop ||
      document.documentElement.scrollTop ||
      document.body.scrollTop;

    if (common.stage.width > 1024) {
      if (common.header) {
        if (common.header.hasClass("actived")) {
          common.header.removeClass("actived");
          $("html").removeClass("fix");
        }
      }
    }
  },
  //   스크롤 했을 때 gnb가 섹션 위로 올라가는 이벤트?
  scroll: function () {
    common.stage.top =
      window.scrollTop ||
      document.documentElement.scrollTop ||
      document.body.scrollTop;

    if (common.view) {
      var $activeElement;
      var $triggerIndex = common.stage.top + common.stage.height;
      common.view.find(".sections").each(function () {
        if (
          $triggerIndex >= $(this).offset().top &&
          $triggerIndex <= $(this).offset().top + $(this).innerHeight()
        ) {
          $activeElement = $(this);
          common.pageCur = $(this).index();
        }
      });
      if ($activeElement) {
        if (common.pageCur >= 0) {
          var $progress = parseFloat(
            $MATH
              .getPercent(
                $triggerIndex,
                $activeElement.offset().top,
                $activeElement.offset().top + $activeElement.innerHeight()
              )
              .toFixed(0)
          );
          common.gnb.find(".gnb-list-cell").each(function () {
            if (common.pageCur == $(this).index()) {
              $(this).addClass("actived");
              $(this)
                .find(".bar")
                .css({ width: $progress + "%" });
            } else {
              $(this).removeClass("actived");
              $(this)
                .find(".bar")
                .css({ width: 0 + "%" });
            }
          });
        }
      }
    }
  },

  start: function () {
    if (common.container) {
      common.container.addClass("start");
      setTimeout(function () {
        common.container.addClass("actived");
        common.container.attr("style", "");
      }, 1000);
    }
  },

  //   게임영역 비디오 오픈 이벤트
  gameVideoOpen: function (_index) {
    var $element = $(".game-group").eq(_index);
    openVideo($element.find(".item-icon").attr("data-id"));
  },

  gameVideoClose: function (obj) {
    var $parentElement = $(".game");
    var $element = $(obj).parents(".game-group");
    var $thumb = $element.find(".game-thumb");
    var $outer = $thumb.find(".item-outer");
    var $inner = $thumb.find(".item-inner");
    var $visual = $thumb.find(".item-visual");
    var $data = $thumb.find(".item-data");
    var $index = $element.find(".video-parents").attr("data-index");
    var $oldPos = {
      x: $thumb.offset().left,
      y: $thumb.offset().top - common.stage.top,
      w: $thumb.width(),
      h: $thumb.height(),
    };
    common.gameVideo[$index].muted(true);
    common.gameVideo[$index].controls(false);
    common.gameVideo[$index].volumn(0);
    common.gameVideo[$index].play();
    $parentElement.removeClass("actived");
    $element.removeClass("open actived");
    $inner.removeClass("actived");
    if (common.stage.width > 768) {
      gsap.to($data, {
        duration: 0.6,
        top: -100,
        height: $thumb.height() + 200,
        y: 0,
        ease: Power3.easeOut,
        onComplete: function () {
          $data.attr("style", "");
        },
      });
      gsap.killTweensOf($inner);
      gsap.to($inner, {
        duration: 0.6,
        delay: 0,
        top: $oldPos.y + "px",
        left: $oldPos.x + "px",
        x: "0%",
        y: "0%",
        width: $oldPos.w,
        height: $oldPos.h,
        ease: Power3.easeOut,
        onComplete: function () {
          $outer.attr("style", "");
          $inner.attr("style", "");
          $("html").removeClass("fix");
          common.gameVideoThumbState = true;
          common.animation.sceneUpdate();
        },
      });
    } else {
      $("html").removeClass("fix");
      common.gameVideo[$index].muted(true);
      common.gameVideo[$index].controls(false);
      common.gameVideo[$index].volumn(0);
      common.gameVideo[$index].play();
    }
  },

  animation: {
    controller: null,
    elements: {},
    tweener: {},
    scene: {},

    init: function () {
      this.controller = new ScrollMagic.Controller();

      this.play();
      this.resize();
      window.addEventListener("resize", this.resize.bind(this));
    },

    play: function () {
      var _this = this;

      this.effectContainer = document.querySelectorAll(".pc-effect-data");
      if (this.effectContainer.length > 0) {
        for (var k = 0; k < this.effectContainer.length; k++) {
          var effects = new this.fadeEffect(this.effectContainer[k]);
        }
      }

      this.mobileEffectContainer = document.querySelectorAll(".mo-effect-data");
      if (this.mobileEffectContainer.length > 0) {
        for (var w = 0; w < this.mobileEffectContainer.length; w++) {
          var mobileEffects = new this.fadeEffect(
            this.mobileEffectContainer[w]
          );
        }
      }

      this.elements.introElement = $(".intro");
      this.elements.overviewElement = $(".overview");
      this.elements.specElement = $(".spec");
      this.elements.adventureElement = $(".adventure");
      this.elements.gameElement = $(".game");
    },

    resize: function () {
      var _this = this;

      this.sceneReset();

      var stageH = common.stage.height;

      if (common.stage.width >= 769) {
        /*
				// =========================================================== //
				// PC
				// =========================================================== //
				*/
        /*
				// =========================================================== //
				// intro
				// =========================================================== //
				*/
        this.scene.introScene1 = new ScrollMagic.Scene({
          triggerElement: this.elements.introElement[0],
          triggerHook: 0,
        }).addTo(this.controller);

        this.scene.introScene2 = new ScrollMagic.Scene({
          triggerElement: this.elements.introElement[0],
          triggerHook: 0,
        }).addTo(this.controller);

        this.scene.introScene2.on("enter", function () {
          common.header.addClass("open");
          common.container.addClass("open");
        });

        this.scene.introScene2.on("leave", function (event) {
          //console.log()
          if (event.state == "BEFORE") {
            common.header.removeClass("open");
            common.container.removeClass("open");
          }
        });

        this.elements.introElement.find(".intro-words").attr("style", "");
        this.elements.introElement.find(".intro-logo").attr("style", "");
        this.elements.introElement
          .find(".intro-logo .item-outer")
          .attr("style", "");

        var introTweener1 = gsap.timeline({});
        introTweener1.fromTo(
          this.elements.introElement.find(".intro-words"),
          { y: 0 },
          { y: stageH * 0.7 * -1, ease: Linear.easeNone },
          0
        );
        introTweener1.fromTo(
          this.elements.introElement.find(".intro-logo"),
          { y: "-90%" },
          { y: "-43%", ease: Linear.easeNone },
          0
        );

        var introTweener2 = gsap.timeline({});
        introTweener2.fromTo(
          this.elements.introElement.find(".intro-logo"),
          { width: "8.33vw", rotate: 0, x: "50%" },
          {
            duration: 2,
            rotate: 360,
            width: "41.67vw",
            x: "0%",
            ease: Linear.easeNone,
          }
        );
        introTweener2.fromTo(
          this.elements.introElement.find(".intro-logo .item-outer"),
          { x: "0%", y: "0%" },
          { duration: 1, x: "-50%", y: "0%", ease: Linear.easeNone },
          0
        );
        introTweener2.to(
          this.elements.introElement.find(".intro-logo .item-outer"),
          { duration: 1, x: "0%", y: "0%", ease: Linear.easeNone },
          1
        );

        this.scene.introScene1.setTween(introTweener1);
        this.scene.introScene1.offset(0);
        this.scene.introScene1.duration(stageH);
        this.scene.introScene2.setTween(introTweener2);
        this.scene.introScene2.offset(stageH);
        this.scene.introScene2.duration(stageH);

        /*
				// =========================================================== //
				// spec
				// =========================================================== //
				*/

        this.scene.specScene1 = new ScrollMagic.Scene({
          triggerElement: this.elements.specElement[0],
          triggerHook: 1,
        }).addTo(this.controller);

        this.scene.specScene7 = new ScrollMagic.Scene({
          triggerElement: this.elements.specElement[0],
          offset: 0,
          triggerHook: 0,
        }).addTo(this.controller);

        this.scene.specScene7.on("enter", function () {
          _this.elements.introElement.find(".intro-logo").addClass("hide");
        });

        this.scene.specScene7.on("leave", function (event) {
          if (event.state == "BEFORE") {
            _this.elements.introElement.find(".intro-logo").removeClass("hide");
          }
        });

        this.scene.specScene8 = new ScrollMagic.Scene({
          triggerElement: this.elements.specElement[0],
          offset: 0,
          triggerHook: 0.7,
        }).addTo(this.controller);

        this.scene.specScene8.on("enter", function () {
          _this.elements.specElement.find(".cover").addClass("actived");
        });

        this.scene.specScene8.on("leave", function (event) {
          if (event.state == "BEFORE") {
            _this.elements.specElement.find(".cover").removeClass("actived");
          }
        });

        this.scene.specScene9 = new ScrollMagic.Scene({
          triggerElement: this.elements.specElement.find(".content-inner")[0],
          offset: 0,
          triggerHook: 0.9,
        }).addTo(this.controller);

        this.elements.introElement
          .find(".intro-logo .item-inner")
          .attr("style", "");
        this.elements.overviewElement.find(".txt-group").attr("style", "");
        this.elements.specElement.find(".item-1").attr("style", "");
        this.elements.specElement.find(".item-2").attr("style", "");
        this.elements.specElement.find(".item-3").attr("style", "");

        var specTweener1 = gsap.timeline({});
        specTweener1.fromTo(
          this.elements.introElement.find(".intro-logo .item-inner"),
          { y: 0 },
          { y: -50, ease: Linear.easeNone },
          0
        );

        specTweener1.fromTo(
          this.elements.overviewElement.find(".txt-group"),
          { y: 0 },
          { y: 10, ease: Linear.easeNone },
          0
        );

        var specTweener9 = gsap.timeline({});
        specTweener9.fromTo(
          this.elements.specElement.find(".item-1"),
          { y: 0, alpha: 0 },
          { duration: 0.6, delay: 0, y: 0, alpha: 1, ease: Power3.easeOut }
        );
        specTweener9.fromTo(
          this.elements.specElement.find(".item-2"),
          { y: 80, alpha: 0 },
          { duration: 0.6, delay: 0.1, y: 0, alpha: 1, ease: Power3.easeOut },
          "<"
        );
        specTweener9.fromTo(
          this.elements.specElement.find(".item-3"),
          { y: 160, alpha: 0 },
          { duration: 0.6, delay: 0.2, y: 0, alpha: 1, ease: Power3.easeOut },
          "<"
        );

        this.scene.specScene1.setTween(specTweener1);
        this.scene.specScene1.offset(0);
        this.scene.specScene1.duration(common.stage.height);
        this.scene.specScene9.setTween(specTweener9);

        /*
			// =========================================================== //
			// Navigation
			// =========================================================== //
		*/
        this.scene.gnbWhite1 = new ScrollMagic.Scene({
          triggerElement: $(".spec")[0],
          offset: 0,
          triggerHook: 1,
          duration: function () {
            return $(".spec").innerHeight();
          },
        }).addTo(this.controller);
        this.scene.gnbWhite1.on("enter", function () {
          common.gnb.addClass("white");
        });

        this.scene.gnbWhite1.on("leave", function (event) {
          //console.log()
          common.gnb.removeClass("white");
        });

        this.scene.gnbWhite2 = new ScrollMagic.Scene({
          triggerElement: $(".contact")[0],
          offset: 0,
          triggerHook: 1,
          duration: function () {
            return $(".contact").innerHeight();
          },
        }).addTo(this.controller);
        this.scene.gnbWhite2.on("enter", function () {
          common.gnb.addClass("white");
        });

        this.scene.gnbWhite2.on("leave", function (event) {
          //console.log()
          if (event.state == "BEFORE") {
            common.gnb.removeClass("white");
          }
        });

        this.scene.logoWhite1 = new ScrollMagic.Scene({
          triggerElement: $(".spec")[0],
          offset: 0,
          triggerHook: 0,
          duration: function () {
            return $(".spec").innerHeight();
          },
        }).addTo(this.controller);
        this.scene.logoWhite1.on("enter", function () {
          common.header.find(".logo").addClass("white");
          common.header.find(".header-sns-menu").addClass("white");
        });

        this.scene.logoWhite1.on("leave", function (event) {
          //console.log()
          common.header.find(".logo").removeClass("white");
          common.header.find(".header-sns-menu").removeClass("white");
        });
      } else {
        /*
				// =========================================================== //
				// MOBILE
				// =========================================================== //
				*/
        /*
				// =========================================================== //
				// intro
				// =========================================================== //
				*/

        this.scene.introScene2 = new ScrollMagic.Scene({
          triggerElement: this.elements.introElement[0],
          triggerHook: 0.5,
        }).addTo(this.controller);

        this.scene.introScene2.on("enter", function () {
          common.header.addClass("open");
          common.container.addClass("open");
        });

        this.scene.introScene2.on("leave", function (event) {
          //console.log()
          if (event.state == "BEFORE") {
            common.header.removeClass("open");
            common.container.removeClass("open");
          }
        });
        this.scene.introScene2.offset(stageH);
        this.scene.introScene2.duration(stageH * 0.5);

        this.elements.introElement.find(".intro-words").attr("style", "");
        this.elements.introElement
          .find(".intro-logo")
          .attr("style", "")
          .removeClass("hide");
        this.elements.introElement
          .find(".intro-logo .item-outer")
          .attr("style", "");

        /*
				// =========================================================== //
				// spec
				// =========================================================== //
				*/

        this.scene.overviewScene1 = new ScrollMagic.Scene({
          triggerElement: this.elements.overviewElement[0],
          offset: 20,
          triggerHook: 0,
        }).addTo(this.controller);

        this.scene.overviewScene1.on("enter", function () {
          common.header.find(".logo").addClass("small");
        });

        this.scene.overviewScene1.on("leave", function (event) {
          if (event.state == "BEFORE") {
            common.header.find(".logo").removeClass("small");
          }
        });

        this.scene.specScene1 = new ScrollMagic.Scene({
          triggerElement: this.elements.specElement[0],
          offset: 0,
          triggerHook: 0.7,
        }).addTo(this.controller);

        this.scene.specScene1.on("enter", function () {
          _this.elements.specElement.find(".cover").addClass("actived");
        });

        this.scene.specScene1.on("leave", function (event) {
          if (event.state == "BEFORE") {
            _this.elements.specElement.find(".cover").removeClass("actived");
          }
        });

        this.elements.introElement
          .find(".intro-logo .item-inner")
          .attr("style", "");
        this.elements.overviewElement.find(".txt-group").attr("style", "");
        this.elements.specElement.find(".item-1").attr("style", "");
        this.elements.specElement.find(".item-2").attr("style", "");
        this.elements.specElement.find(".item-3").attr("style", "");

        /*
				// =========================================================== //
				// game
				// =========================================================== //
				*/
        this.elements.gameElement.find(".game-thumb").each(function () {
          $(this).find(".item-icon").attr("style", "");
        });

        this.elements.gameElement
          .find(".game-1 .data-grid .item-inner")
          .attr("style", "");
        this.elements.gameElement
          .find(".game-1 .game-thumb .item-visual")
          .attr("style", "");
        this.elements.gameElement
          .find(".game-1 .game-thumb .item-visual .item-data")
          .attr("style", "");
        this.elements.gameElement
          .find(".game-2 .data-grid .item-inner")
          .attr("style", "");
        this.elements.gameElement
          .find(".game-2 .game-thumb .item-visual")
          .attr("style", "");
        this.elements.gameElement
          .find(".game-2 .game-thumb .item-visual .item-data")
          .attr("style", "");
        this.elements.gameElement
          .find(".game-3 .data-grid .item-inner")
          .attr("style", "");
        this.elements.gameElement
          .find(".game-3 .game-thumb .item-visual")
          .attr("style", "");
        this.elements.gameElement
          .find(".game-3 .game-thumb .item-visual .item-data")
          .attr("style", "");

        /*
			// =========================================================== //
			// Navigation
			// =========================================================== //
		*/
        this.scene.logoWhite1 = new ScrollMagic.Scene({
          triggerElement: $(".spec")[0],
          offset: 0,
          triggerHook: 0,
          duration: function () {
            return $(".spec").innerHeight();
          },
        }).addTo(this.controller);
        this.scene.logoWhite1.on("enter", function () {
          common.header.find(".logo").addClass("white");
          common.header.find(".header-gnb-ui").addClass("white");
        });

        this.scene.logoWhite1.on("leave", function (event) {
          //console.log()
          common.header.find(".logo").removeClass("white");
          common.header.find(".header-gnb-ui").removeClass("white");
        });

        this.scene.gnbWhite2 = new ScrollMagic.Scene({
          triggerElement: $(".contact")[0],
          offset: 0,
          triggerHook: 0,
          duration: function () {
            return $(".contact").innerHeight();
          },
        }).addTo(this.controller);
        this.scene.gnbWhite2.on("enter", function () {
          common.header.find(".logo").addClass("white");
          common.header.find(".header-gnb-ui").addClass("white");
        });

        this.scene.gnbWhite2.on("leave", function (event) {
          //console.log()
          if (event.state == "BEFORE") {
            common.header.find(".logo").removeClass("white");
            common.header.find(".header-gnb-ui").removeClass("white");
          }
        });
      }
    },

    sceneReset: function () {
      for (var scene in this.scene) {
        if (this.scene[scene]) {
          this.scene[scene].destroy(true);
          this.scene[scene] = null;
        }
        delete this.scene[scene];
      }
      for (var tweener in this.tweener) {
        if (this.tweener[tweener]) this.tweener[tweener] = null;
        delete this.tweener[tweener];
      }
    },

    sceneUpdate: function () {},

    fadeEffect: function (target) {
      var $controller = new ScrollMagic.Controller();
      var $element = target;
      var scenes = new ScrollMagic.Scene({
        triggerElement: $element,
        offset: 0,
        triggerHook: 1,
      }).addTo($controller);
      scenes.on("leave", function () {
        $element.classList.remove("actived");
      });
      scenes.on("enter", function () {
        $element.classList.add("actived");
      });
    },
  },
};

//컨텐츠 유틸 함수
var commonUtils = {
  popZindex: 9999,

  init: function () {
    $(document).on("click", ".ui-pop-close", function () {
      commonUtils.popClose($(this));
    });

    $(document).ready(commonUtils.ready);
    $(window).on("scroll", commonUtils.scroll);
    $(window).on("resize", commonUtils.resize);

    this.scroll();
    this.resize();
  },

  ready: function () {},

  scroll: function () {},

  resize: function () {},

  popOpen: function (id) {
    commonUtils.popZindex++;
    $("#" + id)
      .stop(true)
      .addClass("actived")
      .css({ "z-index": commonUtils.popZindex });
    $("html").addClass("fix");
  },

  popClose: function (target) {
    var parents;
    if (typeof target == "string") {
      parents = $("#" + target);
    } else {
      parents = $(target).parents(".pop-wrap");
    }

    parents.removeClass("actived");
    $("html").removeClass("fix");
  },
};
var $MATH = {
  getMin: function (arr) {
    return Math.min.apply(null, arr);
  },
  getMax: function (arr) {
    return Math.max.apply(null, arr);
  },
  getAverage: function (arr) {
    return arr.reduce(function (sum, current) {
      return sum + current / arr.length;
    }, 0);
  },
  getRandomMinMax: function (min, max) {
    return Math.random() * (max - min) + min;
  },
  getPercent: function (value, vmin, vmax) {
    return ((value - vmin) / (vmax - vmin)) * 100;
  },
  getChangePercent: function (value, Amin, Amax, Bmin, Bmax) {
    var y = ((Bmax - Bmin) / (Amax - Amin)) * (value - Amin) + Bmin;
    return y;
  },
  getPointDistance: function (x1, y1, x2, y2) {
    return Math.sqrt(
      Math.abs((x1 - x2) * (x1 - x2)) + Math.abs((y1 - y2) * (y1 - y2))
    );
  },
  getPointAngel: function (x1, y1, x2, y2) {
    return (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  },
};
var $WINDOW = {
  addFix: function () {
    $DOM.addClass(document.documentElement, "fix");
  },
  removeFix: function () {
    $DOM.removeClass(document.documentElement, "fix");
  },
  getScrollBarWidth: function () {
    var inner = document.createElement("p");
    inner.style.width = "100%";
    inner.style.height = "200px";

    var outer = document.createElement("div");
    outer.style.position = "absolute";
    outer.style.top = "0px";
    outer.style.left = "0px";
    outer.style.visibility = "hidden";
    outer.style.width = "200px";
    outer.style.height = "150px";
    outer.style.overflow = "hidden";
    outer.appendChild(inner);

    document.body.appendChild(outer);
    var w1 = inner.offsetWidth;
    outer.style.overflow = "scroll";
    var w2 = inner.offsetWidth;
    if (w1 == w2) w2 = outer.clientWidth;

    document.body.removeChild(outer);

    return w1 - w2;
  },
  getParameter: function (key) {
    var url = location.href;
    var spoint = url.indexOf("?");
    var query = url.substring(spoint, url.length);
    var keys = new Array();
    var values = new Array();
    var nextStartPoint = 0;
    while (query.indexOf("&", nextStartPoint + 1) > -1) {
      var item = query.substring(
        nextStartPoint,
        query.indexOf("&", nextStartPoint + 1)
      );
      var p = item.indexOf("=");
      keys[keys.length] = item.substring(1, p);
      values[values.length] = item.substring(p + 1, item.length);
      nextStartPoint = query.indexOf("&", nextStartPoint + 1);
    }
    item = query.substring(nextStartPoint, query.length);
    p = item.indexOf("=");
    keys[keys.length] = item.substring(1, p);
    values[values.length] = item.substring(p + 1, item.length);
    var value = "";
    for (var i = 0; i < keys.length; i++) {
      if (keys[i] == key) {
        value = values[i];
      }
    }
    return value;
  },
  getHash: function () {
    var url = window.location.href;
    return url.substring(url.indexOf("#") + 1);
  },
  isMobile: function () {
    return (
      navigator.userAgent.match(
        /iPhone|iPad|iPod|Android|Windows CE|BlackBerry|Symbian|Windows Phone|webOS|Opera Mini|Opera Mobi|POLARIS|IEMobile|lgtelecom|nokia|SonyEricsson/i
      ) != null || navigator.userAgent.match(/LG|SAMSUNG|Samsung/) != null
    );
  },
  isIpadPro: function () {
    return (
      (/iPhone|iPod/.test(navigator.platform) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) &&
      !window.MSStream
    );
  },
  isIE: function () {
    return (
      (navigator.appName == "Netscape" &&
        navigator.userAgent.search("Trident") != -1) ||
      navigator.userAgent.toLowerCase().indexOf("msie") != -1
    );
  },
};
function video(options) {
  var _this = this;
  var $parentElement = options.el;
  var $auto = options.autoPlay || false;
  var $loop = options.loop || false;
  var $video = $parentElement.find("video")[0];
  var $videoState = true;
  var $resize = options.resize;
  var $call = {
    onPlay: options.onPlay || false,
    onPause: options.onPause || false,
    onEnd: options.onEnd || false,
    onError: options.onError || false,
    onInit: options.onInit || false,
    onLoadedData: options.onLoadedData || false,
  };

  var $progress = options.progress;
  var $progressEl = options.progressEl;

  if ($video.currentSrc == "") {
    $videoState = false;
  }

  this.target = this;
  this.first = false;
  this.idx = options.idx;

  $video.onplay = function () {
    if ($videoState) {
      $parentElement.addClass("actived");
      if ($call.onPlay) $call.onPlay.call(_this);
      if ($progress && $progressEl) {
      }
      if (!_this.first) {
        _this.first = true;
      }
    }
  };
  $video.onplaying = function () {
    if ($videoState) $parentElement.addClass("actived");
    if ($progress && $progressEl) {
    }
  };
  $video.onpause = function () {
    if ($videoState) {
      if ($call.onPause) $call.onPause.call(_this);
      if ($progress && $progressEl) {
      }
    }
  };
  $video.onended = function () {
    if ($videoState) {
      if ($loop) this.play();
      if ($call.onEnd) $call.onEnd.call(_this);
      if ($progress && $progressEl) {
        gsap.set($progressEl, { width: 0 });
      }
    }
  };

  $video.onloadeddata = function () {
    if ($call.onLoadedData) $call.onLoadedData.call(_this);
    if ($call.onInit) $call.onInit.call(_this);
  };
  $video.onerror = function () {
    if ($call.onError) $call.onError(_this);
    $videoState = false;
  };
  $video.onunload = function () {
    $videoState = false;
  };

  this.play = function () {
    if ($videoState) $video.play();
  };

  this.stop = function () {
    if ($videoState) $video.pause();
  };

  this.reset = function () {
    if ($videoState) ($video.currentTime = 0), $video.play();
  };

  this.seekTo = function (index) {
    if ($videoState) $video.currentTime = index;
  };

  this.volumn = function (number) {
    if ($videoState) $video.volumn = number;
  };

  this.muted = function (flag) {
    if ($videoState) $video.muted = flag;
  };

  this.controls = function (flag) {
    if ($videoState) $video.controls = flag;
  };

  this.resize = function () {
    //console.log($resize);
    if ($resize == false || $resize == undefined) return false;
    if ($videoState) {
      var videoParentTarget = $($video).parent();
      var videoTarget = $($video);
      var ratio = 16 / 9;

      var width = videoParentTarget.width(),
        pWidth,
        height = videoParentTarget.height(),
        pHeight;
      if (width / ratio < height) {
        pWidth = Math.ceil(height * ratio);
        videoTarget
          .width(pWidth)
          .height(height)
          .css({ left: (width - pWidth) / 2, top: 0 });
      } else {
        pHeight = Math.ceil(width / ratio);
        videoTarget
          .width(width)
          .height(pHeight)
          .css({ left: 0, top: (height - pHeight) / 2 });
      }
    }
  };

  this.getVideoDuration = function () {
    return $video.duration;
  };

  this.resize();
  window.addEventListener("resize", _this.resize);

  if ($auto) this.play();
}

window.addEventListener("DOMContentLoaded", common.ready);
window.addEventListener("load", common.load);
window.addEventListener("resize", common.resize);
window.addEventListener("scroll", common.scroll);

(function () {
  common.init();
})();

const teamSwiper = new Swiper(".team-swiper", {
  slidesPerView: "auto",
  slidesOffsetAfter: 16,
  freeMode: true,
  grabCursor: true,
  // mousewheel: true,
  navigation: {
    nextEl: ".next-team",
    prevEl: ".pre-team",
  },
  breakpoints: {
    768: {
      slidesPerView: "auto",
      slidesOffsetAfter: 0,
    },
  },
});

const teamSwiper2 = new Swiper(".advisor-swiper", {
  slidesPerView: "auto",
  slidesOffsetAfter: 16,
  freeMode: true,
  grabCursor: true,
  // mousewheel: true,
  navigation: {
    nextEl: ".next-advisor",
    prevEl: ".pre-advisor",
  },
  breakpoints: {
    768: {
      slidesOffsetAfter: 0,
    },
  },
});

// lang button
$("#btn-ja").click(function () {
  if ($(".ja-lang").css("display") == "none") {
    $(".ja-lang").show();
    $(".en-lang").hide();
    $("#btn-ja").css("color", "#fff");
    $("#btn-en").css("color", "#868B98");
  }
});
$("#btn-en").click(function () {
  if ($(".en-lang").css("display") == "none") {
    $(".en-lang").show();
    $(".ja-lang").hide();
    $("#btn-en").css("color", "#fff");
    $("#btn-ja").css("color", "#868B98");
  }
});

// 숫자 카운터

document.addEventListener("DOMContentLoaded", () => {
  const counterSection = document.getElementById("numberCount");
  const counters = counterSection.querySelectorAll(".number-text");
  let hasCounted = false;

  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const animateCount = (el, start, end, duration = 2000) => {
    const startTime = performance.now();
    const rawEnd = parseInt(end.replace(/,/g, ""), 10);

    const step = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentNum = Math.floor(start + (rawEnd - start) * progress);
      el.textContent = formatNumber(currentNum);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasCounted) {
          counters.forEach((el) => {
            const start = parseInt(el.dataset.start || "0", 10);
            const end = el.dataset.end;
            animateCount(el, start, end);
          });
          hasCounted = true;
          observer.disconnect(); // 감지 종료
        }
      });
    },
    {
      threshold: 0.5, // 요소가 50% 이상 보이면 시작
    }
  );

  observer.observe(counterSection);

  // 제임스 영역 텍스트 타이핑효과
  const target = document.querySelector(".team-james .text-2");
  const originalText = target.textContent.trim();
  let hasAnimated = false;

  if (window.innerWidth > 1024) {
    const typeText = (element, text, speed = 10) => {
      element.textContent = "";
      let index = 0;

      const interval = setInterval(() => {
        element.textContent += text.charAt(index);
        index++;
        if (index >= text.length) {
          clearInterval(interval);
        }
      }, speed);
    };

    const observer2 = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            typeText(target, originalText);
            hasAnimated = true;
            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    observer2.observe(document.querySelector(".team-james"));
  }

  // 게임 아이템 호버 효과
  const hoverItems = document.querySelectorAll(".hover-item");
  const textItems = document.querySelectorAll(".game-text-wrap .text-item");
  const maskWrap = document.querySelector(".mask-wrap");

  if (window.innerWidth > 1024) {
    hoverItems.forEach((item, index) => {
      item.addEventListener("mouseenter", () => {
        // 딤처리 보이기
        maskWrap.style.opacity = "1";
        maskWrap.style.visibility = "visible";

        // 모든 hover-item 및 text-item에서 'on' 제거
        hoverItems.forEach((el) => el.classList.remove("on"));
        textItems.forEach((el) => el.classList.remove("on"));

        // 현재 hover된 item에 'on' 추가
        item.classList.add("on");

        // 같은 인덱스의 text-item에 'on' 추가
        const classList = item.classList;
        const matchClass = [...classList].find((cls) =>
          ["bsx", "ro", "rrs", "gcb"].includes(cls)
        );
        if (matchClass) {
          const matchedText = document.querySelector(
            `.game-text-wrap .text-item.${matchClass}`
          );
          if (matchedText) matchedText.classList.add("on");
        }
      });

      item.addEventListener("mouseleave", () => {
        // 딤처리 숨기기
        maskWrap.style.opacity = "0";

        // 모든 hover-item 및 text-item에서 'on' 제거
        hoverItems.forEach((el) => el.classList.remove("on"));
        textItems.forEach((el) => el.classList.remove("on"));
      });
    });
  }

  // 헤더 네비
  const allElements = document.getElementsByTagName("*");
  let includesLeft = 0;

  Array.prototype.forEach.call(allElements, function (el) {
    const includePath = el.dataset.includePath;
    if (includePath) {
      includesLeft++;
      const xhttp = new XMLHttpRequest();
      xhttp.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
          el.outerHTML = this.responseText;
          includesLeft--;
          if (includesLeft === 0) {
            initScrollHeader(); // ✅ 모든 include 완료 후 실행
          }
        }
      };
      xhttp.open("GET", includePath, true);
      xhttp.send();
    }
  });

  // 혹시 include가 없을 경우에도 보장
  if (includesLeft === 0) {
    initScrollHeader();
  }

  // 모바일 btn-more 터치 이벤트
  const listItems = document.querySelectorAll(".list-item.more-info");

  listItems.forEach((listItem) => {
    const btnMore = listItem.querySelector(".btn-more");
    const moSubList = listItem.querySelector(".mo-sub-list");

    let isMoSubListVisible = false;

    // btn-more 클릭 시
    btnMore.addEventListener("touchstart", function (e) {
      e.stopPropagation();
      moSubList.style.opacity = "1";
      moSubList.style.pointerEvents = "auto";
      isMoSubListVisible = true;
    });

    // listItem 영역 클릭 시, btn-more가 아니면 닫기
    listItem.addEventListener("touchstart", function (e) {
      if (isMoSubListVisible && !e.target.closest(".btn-more")) {
        moSubList.style.opacity = "0";
        moSubList.style.pointerEvents = "none";
        isMoSubListVisible = false;
      }
    });
  });
});

let hasClassAdded = false; // 한 번만 실행되도록 제어
let timer = null;

function isFullyVisible(el) {
  const rect = el.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <=
      (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

window.addEventListener("scroll", () => {
  const target = document.querySelector(".team-james");

  if (!hasClassAdded && isFullyVisible(target)) {
    if (!timer) {
      timer = setTimeout(() => {
        target.classList.add("on");
        hasClassAdded = true;
      }, 200); //
    }
  } else {
    clearTimeout(timer);
    timer = null;
  }
});

// header event
function initScrollHeader() {
  const isMainPage =
    window.location.pathname === "/" ||
    document.body.classList.contains("main-page");
  if (!isMainPage) return;

  const headers = document.querySelectorAll(".header-section");
  const targetSection = document.querySelector(".section.delabs");

  if (!headers.length || !targetSection) return;

  window.addEventListener("scroll", function () {
    const scrollY = window.scrollY;
    const sectionTop =
      targetSection.getBoundingClientRect().top + window.scrollY;

    headers.forEach((header) => {
      if (scrollY >= sectionTop) {
        if (!header.classList.contains("nav-down")) {
          header.classList.remove("nav-up");
          header.classList.add("nav-down");
          console.log("모든 헤더 nav-down");
        }
      } else if (scrollY <= 0) {
        if (!header.classList.contains("nav-up")) {
          header.classList.remove("nav-down");
          header.classList.add("nav-up");
          console.log("모든 헤더 nav-up");
        }
      }
    });
  });
}

// 상단 헤더 토글 메뉴 클릭 이벤트
$(document).on("click", ".btn-header-toggle-nav", function () {
  const mobileHeader = $("#header");
  if (mobileHeader.hasClass("actived")) {
    mobileHeader.removeClass("actived");
    $("html").removeClass("fix");
  } else {
    mobileHeader.addClass("actived");
    $("html").addClass("fix");
  }
});

// 구글 태그 매니저 버튼 이벤트
document.querySelectorAll(".pre-register-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    if (typeof gtag === "function") {
      gtag("event", "rol_pre_register_click", {
        event_category: "engagement",
        event_label: "Pre-register for Ragnarok Libre",
      });
    }
  });
});

// 라그나로크 버튼
const searchParams = new URLSearchParams(window.location.search);
const searchParamString = searchParams.toString();

const btnPlayRoList = document.querySelectorAll(".btn-play-ro");

btnPlayRoList.forEach((btn) => {
  btn.href =
    `https://dl-rag.delabs.gg/AUW/1072/real/GameMiniDapp/index-kaiaweb.html` +
    `?startapp=U_0E26E130` +
    (searchParamString ? `&${searchParamString}` : "");
});
